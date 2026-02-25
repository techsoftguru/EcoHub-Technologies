const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { Subscription, Service, User, Transaction, ActivityLog } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');

// @route   GET /api/subscriptions
// @desc    Get user's subscriptions
// @access  Private
router.get('/', authenticate, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    
    const query = { user: req.user._id };
    if (status) query.status = status;

    const subscriptions = await Subscription.find(query)
      .populate('service', 'name slug icon category')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await Subscription.countDocuments(query);

    res.json({
      success: true,
      data: {
        subscriptions,
        pagination: {
          total: count,
          pages: Math.ceil(count / limit),
          page: parseInt(page),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get subscriptions error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching subscriptions',
      error: error.message
    });
  }
});

// @route   GET /api/subscriptions/:id
// @desc    Get subscription by ID
// @access  Private
router.get('/:id', authenticate, async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      _id: req.params.id,
      user: req.user._id
    }).populate('service', 'name slug icon features');

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }

    res.json({
      success: true,
      data: { subscription }
    });
  } catch (error) {
    console.error('Get subscription error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching subscription',
      error: error.message
    });
  }
});

// @route   POST /api/subscriptions
// @desc    Create new subscription
// @access  Private
router.post('/', authenticate, [
  body('serviceId').notEmpty().withMessage('Service ID is required'),
  body('planName').notEmpty().withMessage('Plan name is required'),
  body('billingCycle').isIn(['monthly', 'yearly', 'quarterly']).withMessage('Invalid billing cycle')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { serviceId, planName, billingCycle, paymentMethod = 'stripe' } = req.body;

    // Get service
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    // Find the selected plan
    const plan = service.pricingPlans.find(p => p.name === planName && p.isActive);
    if (!plan) {
      return res.status(400).json({
        success: false,
        message: 'Invalid plan selected'
      });
    }

    // Calculate dates
    const startDate = new Date();
    const endDate = new Date();
    
    switch (billingCycle) {
      case 'monthly':
        endDate.setMonth(endDate.getMonth() + 1);
        break;
      case 'quarterly':
        endDate.setMonth(endDate.getMonth() + 3);
        break;
      case 'yearly':
        endDate.setFullYear(endDate.getFullYear() + 1);
        break;
    }

    const price = billingCycle === 'yearly' ? plan.price.yearly : plan.price.monthly;

    // Create subscription
    const subscription = await Subscription.create({
      user: req.user._id,
      service: serviceId,
      plan: {
        name: planName,
        price: price,
        billingCycle
      },
      startDate,
      endDate,
      renewalDate: endDate,
      paymentMethod,
      usage: {
        calls: { used: 0, limit: plan.limits.calls || 0 },
        minutes: { used: 0, limit: plan.limits.minutes || 0 },
        proxies: { used: 0, limit: plan.limits.proxies || 0 },
        numbers: { used: 0, limit: plan.limits.numbers || 0 },
        storage: { used: 0, limit: plan.limits.storage || 0 }
      }
    });

    // Log activity
    await ActivityLog.create({
      user: req.user._id,
      action: 'subscription_created',
      description: `Subscribed to ${service.name} - ${planName} plan`,
      metadata: { subscriptionId: subscription._id, serviceId }
    });

    res.status(201).json({
      success: true,
      message: 'Subscription created successfully',
      data: { subscription }
    });
  } catch (error) {
    console.error('Create subscription error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating subscription',
      error: error.message
    });
  }
});

// @route   PUT /api/subscriptions/:id/cancel
// @desc    Cancel subscription
// @access  Private
router.put('/:id/cancel', authenticate, async (req, res) => {
  try {
    const { reason } = req.body;

    const subscription = await Subscription.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }

    if (subscription.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Subscription is already cancelled'
      });
    }

    subscription.status = 'cancelled';
    subscription.cancelledAt = new Date();
    subscription.cancellationReason = reason;
    subscription.autoRenew = false;
    await subscription.save();

    // Log activity
    await ActivityLog.create({
      user: req.user._id,
      action: 'subscription_cancelled',
      description: 'Subscription cancelled',
      metadata: { subscriptionId: subscription._id, reason }
    });

    res.json({
      success: true,
      message: 'Subscription cancelled successfully',
      data: { subscription }
    });
  } catch (error) {
    console.error('Cancel subscription error:', error);
    res.status(500).json({
      success: false,
      message: 'Error cancelling subscription',
      error: error.message
    });
  }
});

// @route   PUT /api/subscriptions/:id/renew
// @desc    Renew subscription
// @access  Private
router.put('/:id/renew', authenticate, async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }

    // Extend end date based on billing cycle
    const endDate = new Date(subscription.endDate);
    switch (subscription.plan.billingCycle) {
      case 'monthly':
        endDate.setMonth(endDate.getMonth() + 1);
        break;
      case 'quarterly':
        endDate.setMonth(endDate.getMonth() + 3);
        break;
      case 'yearly':
        endDate.setFullYear(endDate.getFullYear() + 1);
        break;
    }

    subscription.status = 'active';
    subscription.endDate = endDate;
    subscription.renewalDate = endDate;
    subscription.cancelledAt = undefined;
    subscription.cancellationReason = undefined;
    await subscription.save();

    // Log activity
    await ActivityLog.create({
      user: req.user._id,
      action: 'subscription_renewed',
      description: 'Subscription renewed',
      metadata: { subscriptionId: subscription._id }
    });

    res.json({
      success: true,
      message: 'Subscription renewed successfully',
      data: { subscription }
    });
  } catch (error) {
    console.error('Renew subscription error:', error);
    res.status(500).json({
      success: false,
      message: 'Error renewing subscription',
      error: error.message
    });
  }
});

// @route   GET /api/subscriptions/admin/all
// @desc    Get all subscriptions (admin only)
// @access  Private/Admin
router.get('/admin/all', authenticate, authorize('admin', 'superadmin'), async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    
    const query = {};
    if (status) query.status = status;

    const subscriptions = await Subscription.find(query)
      .populate('user', 'firstName lastName email')
      .populate('service', 'name slug')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await Subscription.countDocuments(query);

    res.json({
      success: true,
      data: {
        subscriptions,
        pagination: {
          total: count,
          pages: Math.ceil(count / limit),
          page: parseInt(page),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get all subscriptions error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching subscriptions',
      error: error.message
    });
  }
});

module.exports = router;
