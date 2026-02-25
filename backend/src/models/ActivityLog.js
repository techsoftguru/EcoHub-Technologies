const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  action: {
    type: String,
    required: true,
    enum: [
      'login',
      'logout',
      'password_change',
      'profile_update',
      'subscription_created',
      'subscription_cancelled',
      'subscription_renewed',
      'payment_made',
      'service_activated',
      'service_deactivated',
      'call_made',
      'call_received',
      'proxy_created',
      'proxy_rotated',
      'number_purchased',
      'number_released',
      'automation_triggered',
      'ticket_created',
      'ticket_updated',
      'settings_changed',
      'api_key_generated',
      'webhook_configured'
    ]
  },
  description: {
    type: String,
    required: true
  },
  ipAddress: {
    type: String
  },
  userAgent: {
    type: String
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  severity: {
    type: String,
    enum: ['info', 'warning', 'error', 'critical'],
    default: 'info'
  }
}, {
  timestamps: true
});

// Indexes
activityLogSchema.index({ user: 1, createdAt: -1 });
activityLogSchema.index({ action: 1 });
activityLogSchema.index({ severity: 1 });

module.exports = mongoose.model('ActivityLog', activityLogSchema);
