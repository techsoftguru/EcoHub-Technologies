const mongoose = require('mongoose');

const callLogSchema = new mongoose.Schema({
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
  callId: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    enum: ['inbound', 'outbound'],
    required: true
  },
  from: {
    number: {
      type: String,
      required: true
    },
    country: String,
    carrier: String
  },
  to: {
    number: {
      type: String,
      required: true
    },
    country: String,
    carrier: String
  },
  status: {
    type: String,
    enum: ['initiated', 'ringing', 'connected', 'completed', 'failed', 'busy', 'no-answer', 'voicemail'],
    default: 'initiated'
  },
  duration: {
    type: Number, // in seconds
    default: 0
  },
  cost: {
    amount: {
      type: Number,
      default: 0
    },
    currency: {
      type: String,
      default: 'USD'
    },
    ratePerMinute: Number
  },
  recording: {
    enabled: {
      type: Boolean,
      default: false
    },
    url: String,
    duration: Number,
    format: String
  },
  ivr: {
    used: {
      type: Boolean,
      default: false
    },
    menuPath: [String],
    selectedOption: String
  },
  quality: {
    mos: Number, // Mean Opinion Score
    jitter: Number,
    packetLoss: Number,
    latency: Number
  },
  notes: {
    type: String
  },
  tags: [String],
  startedAt: {
    type: Date
  },
  endedAt: {
    type: Date
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }
}, {
  timestamps: true
});

// Indexes for querying
callLogSchema.index({ user: 1, createdAt: -1 });
callLogSchema.index({ callId: 1 });
callLogSchema.index({ status: 1 });
callLogSchema.index({ type: 1 });

module.exports = mongoose.model('CallLog', callLogSchema);
