const express = require('express');
const router = express.Router();
const { Notification } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');

// @route   GET /api/notifications
// @desc    Get user's notifications
// @access  Private
router.get('/', authenticate, async (req, res) => {
  try {
    const { status = 'unread', page = 1, limit = 20 } = req.query;
    
    const query = { user: req.user._id };
    if (status !== 'all') query.status = status;

    const notifications = await Notification.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await Notification.countDocuments({ user: req.user._id, status: 'unread' });

    res.json({
      success: true,
      data: {
        notifications,
        unreadCount: count,
        pagination: {
          total: await Notification.countDocuments(query),
          pages: Math.ceil(await Notification.countDocuments(query) / limit),
          page: parseInt(page),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get notifications error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching notifications',
      error: error.message
    });
  }
});

// @route   PUT /api/notifications/:id/read
// @desc    Mark notification as read
// @access  Private
router.put('/:id/read', authenticate, async (req, res) => {
  try {
    const notification = await Notification.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found'
      });
    }

    notification.status = 'read';
    notification.readAt = new Date();
    await notification.save();

    res.json({
      success: true,
      message: 'Notification marked as read'
    });
  } catch (error) {
    console.error('Mark read error:', error);
    res.status(500).json({
      success: false,
      message: 'Error marking notification as read',
      error: error.message
    });
  }
});

// @route   PUT /api/notifications/read-all
// @desc    Mark all notifications as read
// @access  Private
router.put('/read-all', authenticate, async (req, res) => {
  try {
    await Notification.updateMany(
      { user: req.user._id, status: 'unread' },
      { status: 'read', readAt: new Date() }
    );

    res.json({
      success: true,
      message: 'All notifications marked as read'
    });
  } catch (error) {
    console.error('Mark all read error:', error);
    res.status(500).json({
      success: false,
      message: 'Error marking notifications as read',
      error: error.message
    });
  }
});

// @route   DELETE /api/notifications/:id
// @desc    Delete notification
// @access  Private
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const notification = await Notification.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found'
      });
    }

    await notification.deleteOne();

    res.json({
      success: true,
      message: 'Notification deleted'
    });
  } catch (error) {
    console.error('Delete notification error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting notification',
      error: error.message
    });
  }
});

// @route   POST /api/notifications/admin/send
// @desc    Send notification to user (admin only)
// @access  Private/Admin
router.post('/admin/send', authenticate, authorize('admin', 'superadmin'), async (req, res) => {
  try {
    const { userId, type, title, message, priority = 'medium', link } = req.body;

    const notification = await Notification.create({
      user: userId,
      type,
      title,
      message,
      priority,
      link,
      sentVia: { inApp: true }
    });

    res.status(201).json({
      success: true,
      message: 'Notification sent successfully',
      data: { notification }
    });
  } catch (error) {
    console.error('Send notification error:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending notification',
      error: error.message
    });
  }
});

// @route   POST /api/notifications/admin/broadcast
// @desc    Broadcast notification to all users (admin only)
// @access  Private/Admin
router.post('/admin/broadcast', authenticate, authorize('admin', 'superadmin'), async (req, res) => {
  try {
    const { type, title, message, priority = 'medium', link } = req.body;

    const { User } = require('../models');
    const users = await User.find({ isActive: true }).select('_id');

    const notifications = await Notification.insertMany(
      users.map(user => ({
        user: user._id,
        type,
        title,
        message,
        priority,
        link,
        sentVia: { inApp: true }
      }))
    );

    res.status(201).json({
      success: true,
      message: `Broadcast sent to ${notifications.length} users`,
      data: { count: notifications.length }
    });
  } catch (error) {
    console.error('Broadcast error:', error);
    res.status(500).json({
      success: false,
      message: 'Error broadcasting notification',
      error: error.message
    });
  }
});

module.exports = router;
