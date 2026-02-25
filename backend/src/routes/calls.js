const express = require('express');
const router = express.Router();
const { CallLog, Subscription, ActivityLog } = require('../models');
const { authenticate } = require('../middleware/auth');

// @route   GET /api/calls
// @desc    Get user's call logs
// @access  Private
router.get('/', authenticate, async (req, res) => {
  try {
    const { page = 1, limit = 20, type, status } = req.query;
    
    const query = { user: req.user._id };
    if (type) query.type = type;
    if (status) query.status = status;

    const calls = await CallLog.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await CallLog.countDocuments(query);

    // Get call statistics
    const stats = await CallLog.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: null,
          totalCalls: { $sum: 1 },
          totalDuration: { $sum: '$duration' },
          totalCost: { $sum: '$cost.amount' },
          inboundCalls: {
            $sum: { $cond: [{ $eq: ['$type', 'inbound'] }, 1, 0] }
          },
          outboundCalls: {
            $sum: { $cond: [{ $eq: ['$type', 'outbound'] }, 1, 0] }
          }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        calls,
        stats: stats[0] || {
          totalCalls: 0,
          totalDuration: 0,
          totalCost: 0,
          inboundCalls: 0,
          outboundCalls: 0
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
    console.error('Get calls error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching calls',
      error: error.message
    });
  }
});

// @route   POST /api/calls
// @desc    Create call log
// @access  Private
router.post('/', authenticate, async (req, res) => {
  try {
    const {
      subscriptionId,
      type,
      from,
      to,
      duration,
      cost,
      recording,
      status = 'completed'
    } = req.body;

    // Verify subscription
    const subscription = await Subscription.findOne({
      _id: subscriptionId,
      user: req.user._id
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }

    // Generate unique call ID
    const callId = `CALL-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const callLog = await CallLog.create({
      user: req.user._id,
      subscription: subscriptionId,
      callId,
      type,
      from,
      to,
      duration,
      cost,
      recording,
      status,
      startedAt: new Date(),
      endedAt: new Date()
    });

    // Update subscription usage
    await subscription.incrementUsage('minutes', Math.ceil(duration / 60));
    if (type === 'outbound') {
      await subscription.incrementUsage('calls');
    }

    // Log activity
    await ActivityLog.create({
      user: req.user._id,
      action: type === 'outbound' ? 'call_made' : 'call_received',
      description: `${type === 'outbound' ? 'Outgoing' : 'Incoming'} call to ${to.number}`,
      metadata: { callId, duration }
    });

    res.status(201).json({
      success: true,
      data: { callLog }
    });
  } catch (error) {
    console.error('Create call error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating call log',
      error: error.message
    });
  }
});

// @route   GET /api/calls/:id
// @desc    Get call by ID
// @access  Private
router.get('/:id', authenticate, async (req, res) => {
  try {
    const call = await CallLog.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!call) {
      return res.status(404).json({
        success: false,
        message: 'Call not found'
      });
    }

    res.json({
      success: true,
      data: { call }
    });
  } catch (error) {
    console.error('Get call error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching call',
      error: error.message
    });
  }
});

// @route   GET /api/calls/stats/overview
// @desc    Get call statistics overview
// @access  Private
router.get('/stats/overview', authenticate, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    const matchStage = { user: req.user._id };
    if (startDate || endDate) {
      matchStage.createdAt = {};
      if (startDate) matchStage.createdAt.$gte = new Date(startDate);
      if (endDate) matchStage.createdAt.$lte = new Date(endDate);
    }

    const dailyStats = await CallLog.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
          },
          calls: { $sum: 1 },
          duration: { $sum: '$duration' },
          cost: { $sum: '$cost.amount' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      success: true,
      data: { dailyStats }
    });
  } catch (error) {
    console.error('Get call stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching call statistics',
      error: error.message
    });
  }
});

module.exports = router;
