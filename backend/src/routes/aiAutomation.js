const express = require('express');
const router = express.Router();
const { AIAutomation, Subscription, ActivityLog } = require('../models');
const { authenticate } = require('../middleware/auth');

// @route   GET /api/ai-automation
// @desc    Get user's AI automations
// @access  Private
router.get('/', authenticate, async (req, res) => {
  try {
    const { status, type, page = 1, limit = 20 } = req.query;
    
    const query = { user: req.user._id };
    if (status) query.status = status;
    if (type) query.type = type;

    const automations = await AIAutomation.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await AIAutomation.countDocuments(query);

    // Get usage statistics
    const stats = await AIAutomation.aggregate([
      { $match: { user: req.user._id } },
      {
        $group: {
          _id: null,
          totalAutomations: { $sum: 1 },
          activeAutomations: {
            $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] }
          },
          totalExecutions: { $sum: '$usage.executionCount' },
          totalApiCalls: { $sum: '$usage.apiCalls' }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        automations,
        stats: stats[0] || {
          totalAutomations: 0,
          activeAutomations: 0,
          totalExecutions: 0,
          totalApiCalls: 0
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
    console.error('Get automations error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching automations',
      error: error.message
    });
  }
});

// @route   POST /api/ai-automation
// @desc    Create new AI automation
// @access  Private
router.post('/', authenticate, async (req, res) => {
  try {
    const {
      subscriptionId,
      name,
      type,
      configuration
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

    const automationId = `AI-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const automation = await AIAutomation.create({
      user: req.user._id,
      subscription: subscriptionId,
      automationId,
      name,
      type,
      configuration,
      status: 'inactive'
    });

    // Log activity
    await ActivityLog.create({
      user: req.user._id,
      action: 'automation_triggered',
      description: `AI automation created: ${name}`,
      metadata: { automationId, type }
    });

    res.status(201).json({
      success: true,
      message: 'AI automation created successfully',
      data: { automation }
    });
  } catch (error) {
    console.error('Create automation error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating automation',
      error: error.message
    });
  }
});

// @route   PUT /api/ai-automation/:id/status
// @desc    Update automation status
// @access  Private
router.put('/:id/status', authenticate, async (req, res) => {
  try {
    const { status } = req.body;

    const automation = await AIAutomation.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!automation) {
      return res.status(404).json({
        success: false,
        message: 'Automation not found'
      });
    }

    automation.status = status;
    await automation.save();

    res.json({
      success: true,
      message: `Automation ${status === 'active' ? 'activated' : 'deactivated'} successfully`,
      data: { automation }
    });
  } catch (error) {
    console.error('Update automation status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating automation status',
      error: error.message
    });
  }
});

// @route   POST /api/ai-automation/:id/execute
// @desc    Execute automation manually
// @access  Private
router.post('/:id/execute', authenticate, async (req, res) => {
  try {
    const automation = await AIAutomation.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!automation) {
      return res.status(404).json({
        success: false,
        message: 'Automation not found'
      });
    }

    // Update execution stats
    automation.usage.executionCount += 1;
    automation.usage.lastExecutedAt = new Date();
    automation.usage.successCount += 1;
    await automation.save();

    // Add log entry
    automation.logs.push({
      level: 'success',
      message: 'Automation executed manually',
      details: { executedBy: req.user._id }
    });
    await automation.save();

    res.json({
      success: true,
      message: 'Automation executed successfully',
      data: { automation }
    });
  } catch (error) {
    console.error('Execute automation error:', error);
    res.status(500).json({
      success: false,
      message: 'Error executing automation',
      error: error.message
    });
  }
});

// @route   GET /api/ai-automation/:id/logs
// @desc    Get automation logs
// @access  Private
router.get('/:id/logs', authenticate, async (req, res) => {
  try {
    const { page = 1, limit = 50 } = req.query;

    const automation = await AIAutomation.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!automation) {
      return res.status(404).json({
        success: false,
        message: 'Automation not found'
      });
    }

    const logs = automation.logs
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice((page - 1) * limit, page * limit);

    res.json({
      success: true,
      data: {
        logs,
        pagination: {
          total: automation.logs.length,
          pages: Math.ceil(automation.logs.length / limit),
          page: parseInt(page),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get automation logs error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching automation logs',
      error: error.message
    });
  }
});

module.exports = router;
