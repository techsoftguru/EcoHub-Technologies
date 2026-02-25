const mongoose = require('mongoose');

const virtualNumberSchema = new mongoose.Schema({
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
  numberId: {
    type: String,
    required: true,
    unique: true
  },
  phoneNumber: {
    type: String,
    required: true
  },
  displayNumber: {
    type: String,
    required: true
  },
  country: {
    type: String,
    required: true
  },
  countryCode: {
    type: String,
    required: true
  },
  region: {
    type: String
  },
  type: {
    type: String,
    enum: ['local', 'toll-free', 'mobile', 'national'],
    required: true
  },
  capabilities: {
    voice: {
      type: Boolean,
      default: true
    },
    sms: {
      type: Boolean,
      default: true
    },
    mms: {
      type: Boolean,
      default: false
    },
    fax: {
      type: Boolean,
      default: false
    }
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'suspended', 'expired', 'porting-in', 'porting-out'],
    default: 'active'
  },
  configuration: {
    forwardTo: String,
    voicemailEnabled: {
      type: Boolean,
      default: true
    },
    voicemailGreeting: String,
    smsWebhook: String,
    voiceWebhook: String,
    businessHours: {
      enabled: {
        type: Boolean,
        default: false
      },
      timezone: String,
      schedule: {
        monday: { start: String, end: String, enabled: Boolean },
        tuesday: { start: String, end: String, enabled: Boolean },
        wednesday: { start: String, end: String, enabled: Boolean },
        thursday: { start: String, end: String, enabled: Boolean },
        friday: { start: String, end: String, enabled: Boolean },
        saturday: { start: String, end: String, enabled: Boolean },
        sunday: { start: String, end: String, enabled: Boolean }
      }
    }
  },
  usage: {
    smsReceived: {
      type: Number,
      default: 0
    },
    smsSent: {
      type: Number,
      default: 0
    },
    callsReceived: {
      type: Number,
      default: 0
    },
    callsMade: {
      type: Number,
      default: 0
    },
    minutesUsed: {
      type: Number,
      default: 0
    }
  },
  monthlyCost: {
    amount: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: 'USD'
    }
  },
  expiresAt: {
    type: Date,
    required: true
  },
  autoRenew: {
    type: Boolean,
    default: true
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }
}, {
  timestamps: true
});

// Indexes
virtualNumberSchema.index({ user: 1, status: 1 });
virtualNumberSchema.index({ numberId: 1 });
virtualNumberSchema.index({ phoneNumber: 1 });
virtualNumberSchema.index({ country: 1 });

module.exports = mongoose.model('VirtualNumber', virtualNumberSchema);
