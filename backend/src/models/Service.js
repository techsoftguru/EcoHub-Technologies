const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Service name is required'],
    trim: true,
    unique: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    required: [true, 'Service description is required']
  },
  shortDescription: {
    type: String,
    maxlength: [200, 'Short description cannot exceed 200 characters']
  },
  category: {
    type: String,
    required: true,
    enum: [
      'voip',
      'proxy',
      'virtual-numbers',
      'ai-automation',
      'enterprise-saas',
      'web-development',
      'mobile-development',
      'hosting',
      'email-hosting',
      'consulting',
      'cybersecurity',
      'cloud-infrastructure'
    ]
  },
  icon: {
    type: String,
    default: 'default-icon'
  },
  image: {
    type: String,
    default: null
  },
  features: [{
    title: String,
    description: String,
    icon: String
  }],
  benefits: [{
    title: String,
    description: String
  }],
  pricingPlans: [{
    name: String,
    description: String,
    price: {
      monthly: Number,
      yearly: Number
    },
    features: [String],
    limits: {
      calls: Number,
      minutes: Number,
      proxies: Number,
      numbers: Number,
      storage: Number,
      users: Number
    },
    isPopular: {
      type: Boolean,
      default: false
    },
    isActive: {
      type: Boolean,
      default: true
    }
  }],
  status: {
    type: String,
    enum: ['active', 'inactive', 'maintenance', 'deprecated'],
    default: 'active'
  },
  documentation: {
    type: String,
    default: null
  },
  apiEndpoint: {
    type: String,
    default: null
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }
}, {
  timestamps: true
});

// Index for search
serviceSchema.index({ name: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Service', serviceSchema);
