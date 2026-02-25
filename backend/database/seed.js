const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const { User, Service } = require('../src/models');

// Connect to database
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecohub_technologies', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const services = [
  {
    name: 'Cloud VoIP',
    slug: 'cloud-voip',
    description: 'Enterprise-grade cloud-based VoIP phone system with advanced call routing, IVR, call recording, and analytics. Perfect for businesses of all sizes looking to modernize their communications.',
    shortDescription: 'Cloud-based phone system with advanced features',
    category: 'voip',
    icon: 'Phone',
    features: [
      { title: 'Call Routing', description: 'Intelligent call distribution based on rules and schedules', icon: 'Route' },
      { title: 'IVR System', description: 'Interactive voice response for automated call handling', icon: 'Menu' },
      { title: 'Call Recording', description: 'Record and store calls for quality and compliance', icon: 'Mic' },
      { title: 'Analytics', description: 'Detailed call analytics and reporting dashboard', icon: 'BarChart' }
    ],
    benefits: [
      { title: 'Cost Savings', description: 'Reduce phone bills by up to 60% compared to traditional systems' },
      { title: 'Scalability', description: 'Easily add or remove lines as your business grows' },
      { title: 'Mobility', description: 'Make and receive calls from anywhere with internet' },
      { title: 'Reliability', description: '99.99% uptime guarantee with redundant infrastructure' }
    ],
    pricingPlans: [
      {
        name: 'Starter',
        description: 'Perfect for small teams',
        price: { monthly: 19, yearly: 190 },
        features: ['5 phone lines', '1000 minutes/month', 'Basic IVR', 'Call recording', 'Email support'],
        limits: { calls: 1000, minutes: 1000, numbers: 5 },
        isPopular: false,
        isActive: true
      },
      {
        name: 'Business',
        description: 'Best for growing companies',
        price: { monthly: 49, yearly: 490 },
        features: ['20 phone lines', '5000 minutes/month', 'Advanced IVR', 'Call analytics', 'API access', 'Priority support'],
        limits: { calls: 5000, minutes: 5000, numbers: 20 },
        isPopular: true,
        isActive: true
      },
      {
        name: 'Enterprise',
        description: 'For large organizations',
        price: { monthly: 99, yearly: 990 },
        features: ['Unlimited lines', 'Unlimited minutes', 'Custom IVR', 'Advanced analytics', 'Full API', '24/7 dedicated support'],
        limits: { calls: 999999, minutes: 999999, numbers: 999 },
        isPopular: false,
        isActive: true
      }
    ]
  },
  {
    name: 'Proxy Solutions',
    slug: 'proxy-solutions',
    description: 'High-quality dedicated and rotating proxies for web scraping, data collection, and anonymity. Geo-targeted IPs from 50+ countries with 99.9% uptime.',
    shortDescription: 'Dedicated and rotating proxies for businesses',
    category: 'proxy',
    icon: 'Globe',
    features: [
      { title: 'Dedicated IPs', description: 'Exclusive proxy IPs not shared with other users', icon: 'Lock' },
      { title: 'Rotating Proxies', description: 'Automatic IP rotation for enhanced anonymity', icon: 'RefreshCw' },
      { title: 'Geo-Targeting', description: 'Choose IPs from 50+ countries and cities', icon: 'MapPin' },
      { title: 'High Speed', description: '1Gbps+ connections for fast data transfer', icon: 'Zap' }
    ],
    benefits: [
      { title: 'Anonymity', description: 'Hide your real IP address and location' },
      { title: 'Scraping', description: 'Collect data without getting blocked' },
      { title: 'Security', description: 'Protect your online activities and data' },
      { title: 'Compliance', description: 'Stay compliant with regional regulations' }
    ],
    pricingPlans: [
      {
        name: 'Basic',
        description: 'For individual users',
        price: { monthly: 29, yearly: 290 },
        features: ['5 proxies', '10GB bandwidth', 'HTTP/HTTPS', 'Email support'],
        limits: { proxies: 5 },
        isPopular: false,
        isActive: true
      },
      {
        name: 'Professional',
        description: 'For small teams',
        price: { monthly: 79, yearly: 790 },
        features: ['25 proxies', '100GB bandwidth', 'All protocols', 'Rotation', 'Priority support'],
        limits: { proxies: 25 },
        isPopular: true,
        isActive: true
      },
      {
        name: 'Enterprise',
        description: 'For large operations',
        price: { monthly: 199, yearly: 1990 },
        features: ['100 proxies', 'Unlimited bandwidth', 'All protocols', 'Custom rotation', 'Dedicated support'],
        limits: { proxies: 100 },
        isPopular: false,
        isActive: true
      }
    ]
  },
  {
    name: 'Virtual Numbers',
    slug: 'virtual-numbers',
    description: 'Get local, toll-free, and mobile phone numbers from 50+ countries. Perfect for establishing a local presence, receiving SMS, and managing business communications globally.',
    shortDescription: 'International phone numbers for SMS and calls',
    category: 'virtual-numbers',
    icon: 'Smartphone',
    features: [
      { title: 'Global Coverage', description: 'Numbers from 50+ countries worldwide', icon: 'World' },
      { title: 'SMS Enabled', description: 'Send and receive SMS messages', icon: 'MessageSquare' },
      { title: 'Call Forwarding', description: 'Forward calls to any number', icon: 'PhoneForwarded' },
      { title: 'Webhooks', description: 'Real-time notifications for calls and SMS', icon: 'Webhook' }
    ],
    benefits: [
      { title: 'Local Presence', description: 'Establish presence in multiple countries' },
      { title: 'Cost Effective', description: 'No need for physical offices abroad' },
      { title: 'Flexibility', description: 'Change settings anytime from dashboard' },
      { title: 'Integration', description: 'Connect with your existing systems' }
    ],
    pricingPlans: [
      {
        name: 'Starter',
        description: 'For small businesses',
        price: { monthly: 15, yearly: 150 },
        features: ['3 numbers', '1000 SMS/month', 'Call forwarding', 'Email support'],
        limits: { numbers: 3 },
        isPopular: false,
        isActive: true
      },
      {
        name: 'Business',
        description: 'For growing companies',
        price: { monthly: 39, yearly: 390 },
        features: ['10 numbers', '5000 SMS/month', 'Advanced routing', 'API access', 'Priority support'],
        limits: { numbers: 10 },
        isPopular: true,
        isActive: true
      },
      {
        name: 'Enterprise',
        description: 'For large organizations',
        price: { monthly: 99, yearly: 990 },
        features: ['Unlimited numbers', 'Unlimited SMS', 'Custom solutions', 'Full API', '24/7 support'],
        limits: { numbers: 999 },
        isPopular: false,
        isActive: true
      }
    ]
  },
  {
    name: 'AI Automation',
    slug: 'ai-automation',
    description: 'Leverage the power of AI to automate customer support, generate reports, and streamline business workflows. Custom AI solutions tailored to your needs.',
    shortDescription: 'AI-powered automation for business processes',
    category: 'ai-automation',
    icon: 'Bot',
    features: [
      { title: 'AI Chatbots', description: 'Intelligent chatbots for customer support', icon: 'MessageCircle' },
      { title: 'Workflow Automation', description: 'Automate repetitive tasks and processes', icon: 'Workflow' },
      { title: 'Smart Reporting', description: 'AI-generated insights and reports', icon: 'FileText' },
      { title: 'Integration', description: 'Connect with 100+ apps and services', icon: 'Plug' }
    ],
    benefits: [
      { title: '24/7 Support', description: 'Provide round-the-clock customer service' },
      { title: 'Cost Reduction', description: 'Reduce support costs by up to 70%' },
      { title: 'Scalability', description: 'Handle unlimited concurrent conversations' },
      { title: 'Insights', description: 'Gain valuable insights from customer interactions' }
    ],
    pricingPlans: [
      {
        name: 'Starter',
        description: 'For small businesses',
        price: { monthly: 49, yearly: 490 },
        features: ['1 chatbot', '1000 conversations/month', 'Basic integrations', 'Email support'],
        limits: {},
        isPopular: false,
        isActive: true
      },
      {
        name: 'Professional',
        description: 'For growing companies',
        price: { monthly: 129, yearly: 1290 },
        features: ['5 chatbots', '10000 conversations/month', 'Advanced integrations', 'Workflow automation', 'Priority support'],
        limits: {},
        isPopular: true,
        isActive: true
      },
      {
        name: 'Enterprise',
        description: 'For large organizations',
        price: { monthly: 299, yearly: 2990 },
        features: ['Unlimited chatbots', 'Unlimited conversations', 'Custom AI training', 'Dedicated account manager', '24/7 support'],
        limits: {},
        isPopular: false,
        isActive: true
      }
    ]
  },
  {
    name: 'Enterprise SaaS',
    slug: 'enterprise-saas',
    description: 'Comprehensive suite of enterprise tools including project management, workflow automation, analytics dashboards, and team collaboration features.',
    shortDescription: 'Complete enterprise software suite',
    category: 'enterprise-saas',
    icon: 'Building2',
    features: [
      { title: 'Project Management', description: 'Plan, track, and manage projects', icon: 'Kanban' },
      { title: 'Team Collaboration', description: 'Real-time collaboration tools', icon: 'Users' },
      { title: 'Analytics Dashboard', description: 'Business intelligence and KPI tracking', icon: 'LineChart' },
      { title: 'Workflow Engine', description: 'Design and automate workflows', icon: 'GitBranch' }
    ],
    benefits: [
      { title: 'Productivity', description: 'Boost team productivity by 40%' },
      { title: 'Visibility', description: 'Get real-time visibility into operations' },
      { title: 'Collaboration', description: 'Improve team collaboration and communication' },
      { title: 'Decision Making', description: 'Make data-driven decisions' }
    ],
    pricingPlans: [
      {
        name: 'Team',
        description: 'For small teams',
        price: { monthly: 29, yearly: 290 },
        features: ['Up to 10 users', '5 projects', 'Basic analytics', 'Email support'],
        limits: { users: 10 },
        isPopular: false,
        isActive: true
      },
      {
        name: 'Business',
        description: 'For growing companies',
        price: { monthly: 79, yearly: 790 },
        features: ['Up to 50 users', 'Unlimited projects', 'Advanced analytics', 'API access', 'Priority support'],
        limits: { users: 50 },
        isPopular: true,
        isActive: true
      },
      {
        name: 'Enterprise',
        description: 'For large organizations',
        price: { monthly: 199, yearly: 1990 },
        features: ['Unlimited users', 'Unlimited projects', 'Custom analytics', 'Full API', 'Dedicated support'],
        limits: { users: 9999 },
        isPopular: false,
        isActive: true
      }
    ]
  },
  {
    name: 'Web Development',
    slug: 'web-development',
    description: 'Professional web development services including custom websites, web applications, e-commerce solutions, and CMS development using modern technologies.',
    shortDescription: 'Custom web development services',
    category: 'web-development',
    icon: 'Code',
    features: [
      { title: 'Custom Websites', description: 'Tailored websites for your brand', icon: 'Layout' },
      { title: 'Web Applications', description: 'Scalable web apps with modern tech', icon: 'AppWindow' },
      { title: 'E-commerce', description: 'Online stores with secure payments', icon: 'ShoppingCart' },
      { title: 'CMS Development', description: 'Custom content management systems', icon: 'FileEdit' }
    ],
    benefits: [
      { title: 'Custom Solutions', description: 'Built specifically for your needs' },
      { title: 'Modern Tech', description: 'Using latest technologies and frameworks' },
      { title: 'Responsive', description: 'Works perfectly on all devices' },
      { title: 'SEO Ready', description: 'Optimized for search engines' }
    ],
    pricingPlans: [
      {
        name: 'Basic',
        description: 'For simple websites',
        price: { monthly: 999, yearly: 999 },
        features: ['5 pages', 'Responsive design', 'Basic SEO', '1 month support'],
        limits: {},
        isPopular: false,
        isActive: true
      },
      {
        name: 'Business',
        description: 'For professional sites',
        price: { monthly: 2499, yearly: 2499 },
        features: ['15 pages', 'Custom design', 'Advanced SEO', 'CMS integration', '3 months support'],
        limits: {},
        isPopular: true,
        isActive: true
      },
      {
        name: 'Enterprise',
        description: 'For complex projects',
        price: { monthly: 4999, yearly: 4999 },
        features: ['Unlimited pages', 'Custom features', 'Full SEO', 'Advanced integrations', '12 months support'],
        limits: {},
        isPopular: false,
        isActive: true
      }
    ]
  },
  {
    name: 'Mobile App Development',
    slug: 'mobile-app-development',
    description: 'Native and cross-platform mobile app development for iOS and Android. From concept to launch, we build apps that users love.',
    shortDescription: 'iOS and Android app development',
    category: 'mobile-development',
    icon: 'Smartphone',
    features: [
      { title: 'iOS Apps', description: 'Native iPhone and iPad applications', icon: 'Apple' },
      { title: 'Android Apps', description: 'Native Android applications', icon: 'Android' },
      { title: 'Cross-Platform', description: 'React Native and Flutter apps', icon: 'Layers' },
      { title: 'App Store Publishing', description: 'Full support for app submission', icon: 'Upload' }
    ],
    benefits: [
      { title: 'Native Performance', description: 'Smooth and responsive apps' },
      { title: 'User Experience', description: 'Intuitive and engaging UX' },
      { title: 'Scalability', description: 'Apps that grow with your business' },
      { title: 'Maintenance', description: 'Ongoing support and updates' }
    ],
    pricingPlans: [
      {
        name: 'Starter',
        description: 'For MVPs',
        price: { monthly: 4999, yearly: 4999 },
        features: ['Single platform', 'Basic features', 'UI/UX design', '3 months support'],
        limits: {},
        isPopular: false,
        isActive: true
      },
      {
        name: 'Professional',
        description: 'For full-featured apps',
        price: { monthly: 9999, yearly: 9999 },
        features: ['Both platforms', 'Advanced features', 'Custom UI/UX', 'API integration', '6 months support'],
        limits: {},
        isPopular: true,
        isActive: true
      },
      {
        name: 'Enterprise',
        description: 'For complex apps',
        price: { monthly: 19999, yearly: 19999 },
        features: ['Both platforms', 'Enterprise features', 'Premium UI/UX', 'Full integrations', '12 months support'],
        limits: {},
        isPopular: false,
        isActive: true
      }
    ]
  },
  {
    name: 'Web Hosting',
    slug: 'web-hosting',
    description: 'Reliable and secure web hosting with 99.9% uptime, daily backups, SSL certificates, and 24/7 support. From shared hosting to dedicated servers.',
    shortDescription: 'Reliable web hosting solutions',
    category: 'hosting',
    icon: 'Server',
    features: [
      { title: '99.9% Uptime', description: 'Guaranteed availability', icon: 'Activity' },
      { title: 'Daily Backups', description: 'Automatic data protection', icon: 'Save' },
      { title: 'Free SSL', description: 'Secure your website', icon: 'Shield' },
      { title: 'CDN Included', description: 'Fast global content delivery', icon: 'Globe' }
    ],
    benefits: [
      { title: 'Reliability', description: 'Your site stays online always' },
      { title: 'Speed', description: 'Fast loading times worldwide' },
      { title: 'Security', description: 'Protected against threats' },
      { title: 'Support', description: 'Expert help when you need it' }
    ],
    pricingPlans: [
      {
        name: 'Starter',
        description: 'For small websites',
        price: { monthly: 9, yearly: 90 },
        features: ['10GB SSD storage', '100GB bandwidth', '1 website', 'Free SSL', 'Email support'],
        limits: { storage: 10 },
        isPopular: false,
        isActive: true
      },
      {
        name: 'Business',
        description: 'For growing sites',
        price: { monthly: 29, yearly: 290 },
        features: ['50GB SSD storage', 'Unlimited bandwidth', '10 websites', 'Free SSL', 'Daily backups', 'Priority support'],
        limits: { storage: 50 },
        isPopular: true,
        isActive: true
      },
      {
        name: 'Enterprise',
        description: 'For high-traffic sites',
        price: { monthly: 99, yearly: 990 },
        features: ['200GB SSD storage', 'Unlimited bandwidth', 'Unlimited websites', 'Premium SSL', 'Hourly backups', 'Dedicated support'],
        limits: { storage: 200 },
        isPopular: false,
        isActive: true
      }
    ]
  },
  {
    name: 'Business Email Hosting',
    slug: 'business-email',
    description: 'Professional business email hosting with your domain, spam protection, calendar integration, and mobile sync. Powered by enterprise-grade infrastructure.',
    shortDescription: 'Professional email hosting',
    category: 'email-hosting',
    icon: 'Mail',
    features: [
      { title: 'Custom Domain', description: 'Professional @yourcompany.com emails', icon: 'AtSign' },
      { title: 'Spam Protection', description: 'Advanced spam and virus filtering', icon: 'Shield' },
      { title: 'Calendar & Contacts', description: 'Sync across all devices', icon: 'Calendar' },
      { title: 'Large Storage', description: 'Generous mailbox storage', icon: 'HardDrive' }
    ],
    benefits: [
      { title: 'Professional', description: 'Build trust with custom domain emails' },
      { title: 'Security', description: 'Enterprise-grade email security' },
      { title: 'Productivity', description: 'Integrated calendar and contacts' },
      { title: 'Mobility', description: 'Access email from anywhere' }
    ],
    pricingPlans: [
      {
        name: 'Basic',
        description: 'For small teams',
        price: { monthly: 5, yearly: 50 },
        features: ['5 mailboxes', '10GB per mailbox', 'Webmail access', 'Basic spam filter'],
        limits: { users: 5, storage: 50 },
        isPopular: false,
        isActive: true
      },
      {
        name: 'Business',
        description: 'For growing companies',
        price: { monthly: 15, yearly: 150 },
        features: ['25 mailboxes', '25GB per mailbox', 'Mobile sync', 'Advanced spam filter', 'Priority support'],
        limits: { users: 25, storage: 625 },
        isPopular: true,
        isActive: true
      },
      {
        name: 'Enterprise',
        description: 'For large organizations',
        price: { monthly: 49, yearly: 490 },
        features: ['Unlimited mailboxes', '50GB per mailbox', 'Full sync', 'Enterprise security', 'Dedicated support'],
        limits: { users: 999, storage: 49950 },
        isPopular: false,
        isActive: true
      }
    ]
  },
  {
    name: 'IT Consulting',
    slug: 'it-consulting',
    description: 'Expert IT consulting services to help your business leverage technology effectively. From digital transformation to infrastructure planning.',
    shortDescription: 'Strategic IT consulting services',
    category: 'consulting',
    icon: 'Briefcase',
    features: [
      { title: 'Digital Strategy', description: 'Technology roadmap planning', icon: 'Map' },
      { title: 'Cloud Migration', description: 'Seamless cloud transitions', icon: 'Cloud' },
      { title: 'Security Audit', description: 'Comprehensive security assessment', icon: 'Search' },
      { title: 'Process Optimization', description: 'Streamline IT operations', icon: 'Settings' }
    ],
    benefits: [
      { title: 'Expertise', description: 'Access to seasoned IT professionals' },
      { title: 'Efficiency', description: 'Optimize your technology investments' },
      { title: 'Risk Reduction', description: 'Minimize technology risks' },
      { title: 'Innovation', description: 'Stay ahead with latest technologies' }
    ],
    pricingPlans: [
      {
        name: 'Hourly',
        description: 'Pay as you go',
        price: { monthly: 150, yearly: 150 },
        features: ['$150/hour', 'No commitment', 'All expertise areas', 'Flexible scheduling'],
        limits: {},
        isPopular: false,
        isActive: true
      },
      {
        name: 'Retainer',
        description: 'Monthly support',
        price: { monthly: 2000, yearly: 2000 },
        features: ['20 hours/month', 'Priority scheduling', 'All expertise areas', 'Monthly reports'],
        limits: {},
        isPopular: true,
        isActive: true
      },
      {
        name: 'Project',
        description: 'Fixed price projects',
        price: { monthly: 5000, yearly: 5000 },
        features: ['Custom scope', 'Fixed timeline', 'Dedicated team', 'Project management'],
        limits: {},
        isPopular: false,
        isActive: true
      }
    ]
  },
  {
    name: 'Cybersecurity',
    slug: 'cybersecurity',
    description: 'Comprehensive cybersecurity solutions to protect your business from threats. From penetration testing to 24/7 security monitoring.',
    shortDescription: 'Enterprise cybersecurity solutions',
    category: 'cybersecurity',
    icon: 'Shield',
    features: [
      { title: 'Threat Detection', description: '24/7 threat monitoring', icon: 'Eye' },
      { title: 'Penetration Testing', description: 'Identify vulnerabilities', icon: 'Target' },
      { title: 'Security Audits', description: 'Comprehensive assessments', icon: 'ClipboardCheck' },
      { title: 'Incident Response', description: 'Rapid threat response', icon: 'Siren' }
    ],
    benefits: [
      { title: 'Protection', description: 'Defend against cyber threats' },
      { title: 'Compliance', description: 'Meet security standards' },
      { title: 'Awareness', description: 'Know your security posture' },
      { title: 'Response', description: 'Quick incident handling' }
    ],
    pricingPlans: [
      {
        name: 'Essential',
        description: 'Basic protection',
        price: { monthly: 299, yearly: 2990 },
        features: ['Monthly scans', 'Basic monitoring', 'Email alerts', 'Quarterly reports'],
        limits: {},
        isPopular: false,
        isActive: true
      },
      {
        name: 'Advanced',
        description: 'Comprehensive security',
        price: { monthly: 799, yearly: 7990 },
        features: ['Weekly scans', '24/7 monitoring', 'Real-time alerts', 'Monthly reports', 'Penetration testing'],
        limits: {},
        isPopular: true,
        isActive: true
      },
      {
        name: 'Enterprise',
        description: 'Maximum protection',
        price: { monthly: 1999, yearly: 19990 },
        features: ['Daily scans', 'Advanced monitoring', 'Instant response', 'Weekly reports', 'Full pen testing', 'Dedicated analyst'],
        limits: {},
        isPopular: false,
        isActive: true
      }
    ]
  },
  {
    name: 'Cloud Infrastructure',
    slug: 'cloud-infrastructure',
    description: 'Scalable cloud infrastructure solutions on AWS, Azure, and Google Cloud. From architecture design to ongoing management.',
    shortDescription: 'Cloud infrastructure services',
    category: 'cloud-infrastructure',
    icon: 'Cloud',
    features: [
      { title: 'Cloud Architecture', description: 'Design scalable systems', icon: 'LayoutGrid' },
      { title: 'Migration', description: 'Seamless cloud transitions', icon: 'ArrowRightLeft' },
      { title: 'DevOps', description: 'CI/CD and automation', icon: 'GitMerge' },
      { title: 'Monitoring', description: '24/7 infrastructure monitoring', icon: 'Activity' }
    ],
    benefits: [
      { title: 'Scalability', description: 'Scale resources on demand' },
      { title: 'Cost Efficiency', description: 'Optimize cloud spending' },
      { title: 'Reliability', description: 'High availability systems' },
      { title: 'Innovation', description: 'Leverage latest cloud tech' }
    ],
    pricingPlans: [
      {
        name: 'Starter',
        description: 'For small workloads',
        price: { monthly: 500, yearly: 500 },
        features: ['Architecture design', 'Basic setup', 'Monthly optimization', 'Email support'],
        limits: {},
        isPopular: false,
        isActive: true
      },
      {
        name: 'Business',
        description: 'For growing needs',
        price: { monthly: 1500, yearly: 1500 },
        features: ['Full architecture', 'Complete setup', 'Weekly optimization', 'DevOps setup', 'Priority support'],
        limits: {},
        isPopular: true,
        isActive: true
      },
      {
        name: 'Enterprise',
        description: 'For large scale',
        price: { monthly: 5000, yearly: 5000 },
        features: ['Enterprise architecture', 'Full migration', 'Daily optimization', 'Full DevOps', '24/7 support', 'Dedicated team'],
        limits: {},
        isPopular: false,
        isActive: true
      }
    ]
  }
];

const seedDatabase = async () => {
  try {
    console.log('Starting database seed...');

    // Clear existing services
    await Service.deleteMany({});
    console.log('Cleared existing services');

    // Insert services
    await Service.insertMany(services);
    console.log(`Inserted ${services.length} services`);

    // Create admin user if doesn't exist
    const adminExists = await User.findOne({ email: 'admin@ecohub.co.ke' });
    if (!adminExists) {
      const adminUser = new User({
        firstName: 'System',
        lastName: 'Administrator',
        email: 'admin@ecohub.co.ke',
        password: 'Admin123!',
        role: 'superadmin',
        isEmailVerified: true,
        isActive: true
      });
      await adminUser.save();
      console.log('Created admin user: admin@ecohub.co.ke / Admin123!');
    }

    // Create test user if doesn't exist
    const testUserExists = await User.findOne({ email: 'test@example.com' });
    if (!testUserExists) {
      const testUser = new User({
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        password: 'Test123!',
        role: 'user',
        isEmailVerified: true,
        isActive: true,
        company: 'Test Company'
      });
      await testUser.save();
      console.log('Created test user: test@example.com / Test123!');
    }

    console.log('Database seed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedDatabase();
