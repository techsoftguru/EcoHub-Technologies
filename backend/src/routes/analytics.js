const express = require('express');
const router = express.Router();
const { User, Subscription, Transaction, CallLog, Proxy, VirtualNumber, ActivityLog } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');

// @route   GET /api/analytics/dashboard
// @desc    Get user dashboard analytics
// @access  Private
router.get('/dashboard', authenticate, async (req, res) => {
  try {
    const userId = req.user._id;

    // Get subscription stats
    const subscriptionStats = await Subscription.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          active: {
            $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] }
          },
          monthlySpend: {
            $sum: {
              $cond: [
                { $eq: ['$status', 'active'] },
                '$plan.price',
                0
              ]
            }
          }
        }
      }
    ]);

    // Get recent transactions
    const recentTransactions = await Transaction.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('amount currency status type description createdAt');

    // Get service usage
    const serviceUsage = await Subscription.aggregate([
      { $match: { user: userId } },
      {
        $lookup: {
          from: 'services',
          localField: 'service',
          foreignField: '_id',
          as: 'serviceInfo'
        }
      },
      { $unwind: '$serviceInfo' },
      {
        $group: {
          _id: '$serviceInfo.category',
          count: { $sum: 1 },
          totalSpend: { $sum: '$plan.price' }
        }
      }
    ]);

    // Get activity summary
    const activitySummary = await ActivityLog.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: '$action',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    res.json({
      success: true,
      data: {
        subscriptions: subscriptionStats[0] || { total: 0, active: 0, monthlySpend: 0 },
        recentTransactions,
        serviceUsage,
        activitySummary
      }
    });
  } catch (error) {
    console.error('Get dashboard analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard analytics',
      error: error.message
    });
  }
});

// @route   GET /api/analytics/usage
// @desc    Get detailed usage analytics
// @access  Private
router.get('/usage', authenticate, async (req, res) => {
  try {
    const userId = req.user._id;
    const { startDate, endDate } = req.query;

    const dateMatch = {};
    if (startDate) dateMatch.$gte = new Date(startDate);
    if (endDate) dateMatch.$lte = new Date(endDate);

    // Call usage
    const callStats = await CallLog.aggregate([
      {
        $match: {
          user: userId,
          ...(Object.keys(dateMatch).length > 0 && { createdAt: dateMatch })
        }
      },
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

    // Proxy usage
    const proxyStats = await Proxy.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: null,
          totalBandwidth: { $sum: '$usage.bandwidthUsed' },
          totalRequests: { $sum: '$usage.requestsMade' },
          activeProxies: {
            $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] }
          }
        }
      }
    ]);

    // Virtual number usage
    const numberStats = await VirtualNumber.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: null,
          totalSmsReceived: { $sum: '$usage.smsReceived' },
          totalCallsReceived: { $sum: '$usage.callsReceived' },
          activeNumbers: {
            $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] }
          }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        calls: callStats,
        proxies: proxyStats[0] || { totalBandwidth: 0, totalRequests: 0, activeProxies: 0 },
        virtualNumbers: numberStats[0] || { totalSmsReceived: 0, totalCallsReceived: 0, activeNumbers: 0 }
      }
    });
  } catch (error) {
    console.error('Get usage analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching usage analytics',
      error: error.message
    });
  }
});

// @route   GET /api/analytics/admin/overview
// @desc    Get admin overview analytics
// @access  Private/Admin
router.get('/admin/overview', authenticate, authorize('admin', 'superadmin'), async (req, res) => {
  try {
    // User statistics
    const userStats = await User.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          active: {
            $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] }
          },
          newToday: {
            $sum: {
              $cond: [
                { $gte: ['$createdAt', new Date(Date.now() - 24 * 60 * 60 * 1000)] },
                1,
                0
              ]
            }
          }
        }
      }
    ]);

    // Revenue statistics
    const revenueStats = await Transaction.aggregate([
      { $match: { status: 'completed' } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$amount' },
          totalTransactions: { $sum: 1 },
          todayRevenue: {
            $sum: {
              $cond: [
                { $gte: ['$createdAt', new Date(Date.now() - 24 * 60 * 60 * 1000)] },
                '$amount',
                0
              ]
            }
          }
        }
      }
    ]);

    // Subscription statistics
    const subscriptionStats = await Subscription.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Monthly revenue trend
    const monthlyRevenue = await Transaction.aggregate([
      { $match: { status: 'completed' } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          revenue: { $sum: '$amount' },
          transactions: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
      { $limit: 12 }
    ]);

    // Service popularity
    const servicePopularity = await Subscription.aggregate([
      {
        $lookup: {
          from: 'services',
          localField: 'service',
          foreignField: '_id',
          as: 'serviceInfo'
        }
      },
      { $unwind: '$serviceInfo' },
      {
        $group: {
          _id: '$serviceInfo.name',
          subscribers: { $sum: 1 },
          revenue: { $sum: '$plan.price' }
        }
      },
      { $sort: { subscribers: -1 } },
      { $limit: 5 }
    ]);

    res.json({
      success: true,
      data: {
        users: userStats[0] || { total: 0, active: 0, newToday: 0 },
        revenue: revenueStats[0] || { totalRevenue: 0, totalTransactions: 0, todayRevenue: 0 },
        subscriptions: subscriptionStats,
        monthlyRevenue,
        servicePopularity
      }
    });
  } catch (error) {
    console.error('Get admin analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching admin analytics',
      error: error.message
    });
  }
});

module.exports = router;
