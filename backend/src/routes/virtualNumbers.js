const express = require('express');
const router = express.Router();
const { VirtualNumber, Subscription, ActivityLog } = require('../models');
const { authenticate } = require('../middleware/auth');

// @route   GET /api/virtual-numbers
// @desc    Get user's virtual numbers
// @access  Private
router.get('/', authenticate, async (req, res) => {
  try {
    const { status, country, page = 1, limit = 20 } = req.query;
    
    const query = { user: req.user._id };
    if (status) query.status = status;
    if (country) query.country = country;

    const numbers = await VirtualNumber.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await VirtualNumber.countDocuments(query);

    // Get usage statistics
    const stats = await VirtualNumber.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: null,
          totalNumbers: { $sum: 1 },
          activeNumbers: {
            $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] }
          },
          totalSmsReceived: { $sum: '$usage.smsReceived' },
          totalCallsReceived: { $sum: '$usage.callsReceived' }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        numbers,
        stats: stats[0] || {
          totalNumbers: 0,
          activeNumbers: 0,
          totalSmsReceived: 0,
          totalCallsReceived: 0
        },
        pagination: {
          total: count,
          pages: Math.ceil(count / limit),
          page: parseInt(page),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get virtual numbers error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching virtual numbers',
      error: error.message
    });
  }
});

// @route   POST /api/virtual-numbers
// @desc    Purchase virtual number
// @access  Private
router.post('/', authenticate, async (req, res) => {
  try {
    const {
      subscriptionId,
      country,
      countryCode,
      region,
      type = 'local',
      capabilities
    } = req.body;

    // Verify subscription
    const subscription = await Subscription.findOne({
      _id: subscriptionId,
      user: req.user._id,
      status: 'active'
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Active subscription not found'
      });
    }

    // Check number limit
    if (subscription.hasExceededLimit('numbers')) {
      return res.status(400).json({
        success: false,
        message: 'Number limit reached for this subscription'
      });
    }

    // Generate number (mock - in production would come from telecom provider)
    const numberId = `NUM-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const areaCode = Math.floor(Math.random() * 900) + 100;
    const prefix = Math.floor(Math.random() * 900) + 100;
    const lineNumber = Math.floor(Math.random() * 9000) + 1000;
    const phoneNumber = `${countryCode}${areaCode}${prefix}${lineNumber}`;
    const displayNumber = `+${countryCode} (${areaCode}) ${prefix}-${lineNumber}`;

    const virtualNumber = await VirtualNumber.create({
      user: req.user._id,
      subscription: subscriptionId,
      numberId,
      phoneNumber,
      displayNumber,
      country,
      countryCode,
      region,
      type,
      capabilities: {
        voice: capabilities?.voice ?? true,
        sms: capabilities?.sms ?? true,
        mms: capabilities?.mms ?? false,
        fax: capabilities?.fax ?? false
      },
      monthlyCost: {
        amount: type === 'toll-free' ? 15 : 5,
        currency: 'USD'
      },
      expiresAt: subscription.endDate
    });

    // Update subscription usage
    await subscription.incrementUsage('numbers');

    // Log activity
    await ActivityLog.create({
      user: req.user._id,
      action: 'number_purchased',
      description: `Virtual number purchased: ${displayNumber}`,
      metadata: { numberId, country }
    });

    res.status(201).json({
      success: true,
      message: 'Virtual number purchased successfully',
      data: { virtualNumber }
    });
  } catch (error) {
    console.error('Purchase number error:', error);
    res.status(500).json({
      success: false,
      message: 'Error purchasing virtual number',
      error: error.message
    });
  }
});

// @route   PUT /api/virtual-numbers/:id/configure
// @desc    Configure virtual number
// @access  Private
router.put('/:id/configure', authenticate, async (req, res) => {
  try {
    const { forwardTo, voicemailEnabled, smsWebhook, voiceWebhook, businessHours } = req.body;

    const virtualNumber = await VirtualNumber.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!virtualNumber) {
      return res.status(404).json({
        success: false,
        message: 'Virtual number not found'
      });
    }

    // Update configuration
    if (forwardTo !== undefined) virtualNumber.configuration.forwardTo = forwardTo;
    if (voicemailEnabled !== undefined) virtualNumber.configuration.voicemailEnabled = voicemailEnabled;
    if (smsWebhook !== undefined) virtualNumber.configuration.smsWebhook = smsWebhook;
    if (voiceWebhook !== undefined) virtualNumber.configuration.voiceWebhook = voiceWebhook;
    if (businessHours !== undefined) virtualNumber.configuration.businessHours = businessHours;

    await virtualNumber.save();

    res.json({
      success: true,
      message: 'Virtual number configured successfully',
      data: { virtualNumber }
    });
  } catch (error) {
    console.error('Configure number error:', error);
    res.status(500).json({
      success: false,
      message: 'Error configuring virtual number',
      error: error.message
    });
  }
});

// @route   DELETE /api/virtual-numbers/:id
// @desc    Release virtual number
// @access  Private
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const virtualNumber = await VirtualNumber.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!virtualNumber) {
      return res.status(404).json({
        success: false,
        message: 'Virtual number not found'
      });
    }

    virtualNumber.status = 'expired';
    await virtualNumber.save();

    // Log activity
    await ActivityLog.create({
      user: req.user._id,
      action: 'number_released',
      description: `Virtual number released: ${virtualNumber.displayNumber}`,
      metadata: { numberId: virtualNumber.numberId }
    });

    res.json({
      success: true,
      message: 'Virtual number released successfully'
    });
  } catch (error) {
    console.error('Release number error:', error);
    res.status(500).json({
      success: false,
      message: 'Error releasing virtual number',
      error: error.message
    });
  }
});

// @route   GET /api/virtual-numbers/countries/available
// @desc    Get available countries for numbers
// @access  Public
router.get('/countries/available', async (req, res) => {
  try {
    const countries = [
      { code: 'US', name: 'United States', countryCode: '1', availableTypes: ['local', 'toll-free', 'mobile'] },
      { code: 'GB', name: 'United Kingdom', countryCode: '44', availableTypes: ['local', 'toll-free', 'mobile'] },
      { code: 'CA', name: 'Canada', countryCode: '1', availableTypes: ['local', 'toll-free'] },
      { code: 'AU', name: 'Australia', countryCode: '61', availableTypes: ['local', 'toll-free', 'mobile'] },
      { code: 'DE', name: 'Germany', countryCode: '49', availableTypes: ['local', 'toll-free'] },
      { code: 'FR', name: 'France', countryCode: '33', availableTypes: ['local', 'toll-free'] },
      { code: 'NL', name: 'Netherlands', countryCode: '31', availableTypes: ['local', 'toll-free'] },
      { code: 'SG', name: 'Singapore', countryCode: '65', availableTypes: ['local', 'toll-free'] },
      { code: 'JP', name: 'Japan', countryCode: '81', availableTypes: ['local', 'toll-free'] },
      { code: 'KE', name: 'Kenya', countryCode: '254', availableTypes: ['local', 'mobile'] }
    ];

    res.json({
      success: true,
      data: { countries }
    });
  } catch (error) {
    console.error('Get countries error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching countries',
      error: error.message
    });
  }
});

module.exports = router;
