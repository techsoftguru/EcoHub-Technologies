const mongoose = require('mongoose');

const aiAutomationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subscription: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subscription',
    required: true
  },
  automationId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['chatbot', 'workflow', 'reporting', 'analytics', 'notification', 'integration'],
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'paused', 'error'],
    default: 'inactive'
  },
  configuration: {
    trigger: {
      type: {
        type: String,
        enum: ['schedule', 'event', 'webhook', 'manual'],
        required: true
      },
      schedule: {
        cron: String,
        timezone: String
      },
      event: {
        source: String,
        condition: String
      },
      webhook: {
        url: String,
        method: String,
        headers: mongoose.Schema.Types.Mixed
      }
    },
    actions: [{
      type: {
        type: String,
        enum: ['send-email', 'send-sms', 'webhook', 'database', 'ai-process', 'notification']
      },
      config: mongoose.Schema.Types.Mixed,
      order: Number
    }],
    aiSettings: {
      model: String,
      temperature: Number,
      maxTokens: Number,
      systemPrompt: String,
      contextWindow: Number
    }
  },
  usage: {
    apiCalls: {
      type: Number,
      default: 0
    },
    tokensUsed: {
      type: Number,
      default: 0
    },
    lastExecutedAt: Date,
    executionCount: {
      type: Number,
      default: 0
    },
    successCount: {
      type: Number,
      default: 0
    },
    errorCount: {
      type: Number,
      default: 0
    }
  },
  logs: [{
    timestamp: {
      type: Date,
      default: Date.now
    },
    level: {
      type: String,
      enum: ['info', 'warning', 'error', 'success']
    },
    message: String,
    details: mongoose.Schema.Types.Mixed
  }],
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('AIAutomation', aiAutomationSchema);
