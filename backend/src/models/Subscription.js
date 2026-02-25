const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service',
    required: true
  },
  plan: {
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    billingCycle: {
      type: String,
      enum: ['monthly', 'yearly', 'quarterly'],
      required: true
    }
  },
  status: {
    type: String,
    enum: ['active', 'cancelled', 'expired', 'suspended', 'pending'],
    default: 'pending'
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  renewalDate: {
    type: Date
  },
  autoRenew: {
    type: Boolean,
    default: true
  },
  paymentMethod: {
    type: String,
    enum: ['stripe', 'paypal', 'mpesa', 'bank_transfer'],
    default: 'stripe'
  },
  stripeSubscriptionId: {
    type: String,
    default: null
  },
  stripeCustomerId: {
    type: String,
    default: null
  },
  usage: {
    calls: {
      used: { type: Number, default: 0 },
      limit: { type: Number, default: 0 }
    },
    minutes: {
      used: { type: Number, default: 0 },
      limit: { type: Number, default: 0 }
    },
    proxies: {
      used: { type: Number, default: 0 },
      limit: { type: Number, default: 0 }
    },
    numbers: {
      used: { type: Number, default: 0 },
      limit: { type: Number, default: 0 }
    },
    storage: {
      used: { type: Number, default: 0 },
      limit: { type: Number, default: 0 }
    },
    apiCalls: {
      used: { type: Number, default: 0 },
      limit: { type: Number, default: 0 }
    }
  },
  lastBilledAt: {
    type: Date
  },
  cancelledAt: {
    type: Date
  },
  cancellationReason: {
    type: String
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }
}, {
  timestamps: true
});

// Check if subscription is active
subscriptionSchema.methods.isActive = function() {
  return this.status === 'active' && this.endDate > new Date();
};

// Check usage limits
subscriptionSchema.methods.hasExceededLimit = function(type) {
  if (!this.usage[type]) return false;
  const { used, limit } = this.usage[type];
  return limit > 0 && used >= limit;
};

// Increment usage
subscriptionSchema.methods.incrementUsage = async function(type, amount = 1) {
  if (this.usage[type]) {
    this.usage[type].used += amount;
    await this.save();
  }
};

module.exports = mongoose.model('Subscription', subscriptionSchema);
