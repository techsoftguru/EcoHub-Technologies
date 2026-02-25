const mongoose = require('mongoose');

const proxySchema = new mongoose.Schema({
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
  proxyId: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    enum: ['dedicated', 'rotating', 'shared'],
    required: true
  },
  protocol: {
    type: String,
    enum: ['http', 'https', 'socks4', 'socks5'],
    default: 'http'
  },
  host: {
    type: String,
    required: true
  },
  port: {
    type: Number,
    required: true
  },
  username: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true,
    select: false
  },
  location: {
    country: {
      type: String,
      required: true
    },
    countryCode: String,
    city: String,
    region: String,
    latitude: Number,
    longitude: Number
  },
  isp: {
    name: String,
    asn: String
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'suspended', 'expired', 'banned'],
    default: 'active'
  },
  rotation: {
    enabled: {
      type: Boolean,
      default: false
    },
    interval: Number, // in minutes
    lastRotation: Date
  },
  usage: {
    bandwidthUsed: {
      type: Number, // in MB
      default: 0
    },
    bandwidthLimit: {
      type: Number, // in MB
      default: 0
    },
    requestsMade: {
      type: Number,
      default: 0
    },
    requestLimit: {
      type: Number,
      default: 0
    },
    concurrentConnections: {
      type: Number,
      default: 0
    },
    maxConcurrentConnections: {
      type: Number,
      default: 10
    }
  },
  whitelist: [{
    ip: String,
    description: String,
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  authentication: {
    ipAuth: {
      type: Boolean,
      default: false
    },
    userPassAuth: {
      type: Boolean,
      default: true
    }
  },
  expiresAt: {
    type: Date,
    required: true
  },
  lastUsedAt: {
    type: Date
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }
}, {
  timestamps: true
});

// Indexes
proxySchema.index({ user: 1, status: 1 });
proxySchema.index({ proxyId: 1 });
proxySchema.index({ 'location.country': 1 });

module.exports = mongoose.model('Proxy', proxySchema);
