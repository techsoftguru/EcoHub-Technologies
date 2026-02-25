const express = require('express');
const router = express.Router();
const { Proxy, Subscription, ActivityLog } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');

// @route   GET /api/proxies
// @desc    Get user's proxies
// @access  Private
router.get('/', authenticate, async (req, res) => {
  try {
    const { status, country, page = 1, limit = 20 } = req.query;
    
    const query = { user: req.user._id };
    if (status) query.status = status;
    if (country) query['location.country'] = country;

    const proxies = await Proxy.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await Proxy.countDocuments(query);

    // Get usage statistics
    const stats = await Proxy.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: null,
          totalProxies: { $sum: 1 },
          activeProxies: {
            $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] }
          },
          totalBandwidth: { $sum: '$usage.bandwidthUsed' }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        proxies,
        stats: stats[0] || {
          totalProxies: 0,
          activeProxies: 0,
          totalBandwidth: 0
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
    console.error('Get proxies error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching proxies',
      error: error.message
    });
  }
});

// @route   POST /api/proxies
// @desc    Create new proxy
// @access  Private
router.post('/', authenticate, async (req, res) => {
  try {
    const {
      subscriptionId,
      type,
      protocol,
      location,
      rotation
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

    // Check proxy limit
    if (subscription.hasExceededLimit('proxies')) {
      return res.status(400).json({
        success: false,
        message: 'Proxy limit reached for this subscription'
      });
    }

    // Generate proxy credentials
    const proxyId = `PROXY-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const username = `user_${req.user._id.toString().substr(-8)}`;
    const password = Math.random().toString(36).substr(2, 16);

    // Generate host and port (mock - in production would come from proxy provider)
    const host = `proxy${Math.floor(Math.random() * 100)}.ecohub.io`;
    const port = 8080 + Math.floor(Math.random() * 1000);

    const proxy = await Proxy.create({
      user: req.user._id,
      subscription: subscriptionId,
      proxyId,
      type,
      protocol,
      host,
      port,
      username,
      password,
      location,
      rotation,
      expiresAt: subscription.endDate
    });

    // Update subscription usage
    await subscription.incrementUsage('proxies');

    // Log activity
    await ActivityLog.create({
      user: req.user._id,
      action: 'proxy_created',
      description: `New ${type} proxy created`,
      metadata: { proxyId, location: location.country }
    });

    res.status(201).json({
      success: true,
      message: 'Proxy created successfully',
      data: { proxy }
    });
  } catch (error) {
    console.error('Create proxy error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating proxy',
      error: error.message
    });
  }
});

// @route   POST /api/proxies/:id/rotate
// @desc    Rotate proxy IP
// @access  Private
router.post('/:id/rotate', authenticate, async (req, res) => {
  try {
    const proxy = await Proxy.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!proxy) {
      return res.status(404).json({
        success: false,
        message: 'Proxy not found'
      });
    }

    if (proxy.type !== 'rotating') {
      return res.status(400).json({
        success: false,
        message: 'Only rotating proxies can be manually rotated'
      });
    }

    // Update rotation info (mock - in production would call proxy provider API)
    proxy.rotation.lastRotation = new Date();
    proxy.host = `proxy${Math.floor(Math.random() * 100)}.ecohub.io`;
    await proxy.save();

    // Log activity
    await ActivityLog.create({
      user: req.user._id,
      action: 'proxy_rotated',
      description: 'Proxy IP rotated',
      metadata: { proxyId: proxy.proxyId }
    });

    res.json({
      success: true,
      message: 'Proxy rotated successfully',
      data: { proxy }
    });
  } catch (error) {
    console.error('Rotate proxy error:', error);
    res.status(500).json({
      success: false,
      message: 'Error rotating proxy',
      error: error.message
    });
  }
});

// @route   GET /api/proxies/countries
// @desc    Get available proxy countries
// @access  Public
router.get('/countries', async (req, res) => {
  try {
    const countries = [
      { code: 'US', name: 'United States', cities: ['New York', 'Los Angeles', 'Chicago', 'Miami'] },
      { code: 'GB', name: 'United Kingdom', cities: ['London', 'Manchester', 'Birmingham'] },
      { code: 'DE', name: 'Germany', cities: ['Frankfurt', 'Berlin', 'Munich'] },
      { code: 'FR', name: 'France', cities: ['Paris', 'Lyon', 'Marseille'] },
      { code: 'NL', name: 'Netherlands', cities: ['Amsterdam', 'Rotterdam'] },
      { code: 'CA', name: 'Canada', cities: ['Toronto', 'Vancouver', 'Montreal'] },
      { code: 'AU', name: 'Australia', cities: ['Sydney', 'Melbourne', 'Brisbane'] },
      { code: 'JP', name: 'Japan', cities: ['Tokyo', 'Osaka', 'Yokohama'] },
      { code: 'SG', name: 'Singapore', cities: ['Singapore'] },
      { code: 'IN', name: 'India', cities: ['Mumbai', 'Delhi', 'Bangalore'] }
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
