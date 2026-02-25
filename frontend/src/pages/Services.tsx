import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Phone,
  Globe,
  Bot,
  Building2,
  Code,
  Smartphone,
  Server,
  Mail,
  Briefcase,
  Shield,
  Cloud,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: Phone,
    title: 'Cloud VoIP',
    slug: 'cloud-voip',
    description: 'Enterprise-grade cloud-based VoIP phone system with advanced call routing, IVR, call recording, and analytics.',
    features: ['Call Routing', 'IVR System', 'Call Recording', 'Analytics Dashboard'],
    price: 'From $19/month'
  },
  {
    icon: Globe,
    title: 'Proxy Solutions',
    slug: 'proxy-solutions',
    description: 'High-quality dedicated and rotating proxies for web scraping, data collection, and anonymity.',
    features: ['Dedicated IPs', 'Rotating Proxies', 'Geo-Targeting', '99.9% Uptime'],
    price: 'From $29/month'
  },
  {
    icon: Bot,
    title: 'AI Automation',
    slug: 'ai-automation',
    description: 'AI-powered chatbots and workflow automation to streamline your business processes.',
    features: ['AI Chatbots', 'Workflow Automation', 'Smart Reporting', '100+ Integrations'],
    price: 'From $49/month'
  },
  {
    icon: Building2,
    title: 'Enterprise SaaS',
    slug: 'enterprise-saas',
    description: 'Complete suite of enterprise tools including project management and analytics.',
    features: ['Project Management', 'Team Collaboration', 'Analytics', 'Workflow Engine'],
    price: 'From $29/month'
  },
  {
    icon: Code,
    title: 'Web Development',
    slug: 'web-development',
    description: 'Professional web development services for custom websites and applications.',
    features: ['Custom Websites', 'Web Applications', 'E-commerce', 'CMS Development'],
    price: 'From $999/project'
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    slug: 'mobile-app-development',
    description: 'Native and cross-platform mobile app development for iOS and Android.',
    features: ['iOS Apps', 'Android Apps', 'Cross-Platform', 'App Store Publishing'],
    price: 'From $4,999/project'
  },
  {
    icon: Server,
    title: 'Web Hosting',
    slug: 'web-hosting',
    description: 'Reliable and secure web hosting with 99.9% uptime and daily backups.',
    features: ['99.9% Uptime', 'Daily Backups', 'Free SSL', 'CDN Included'],
    price: 'From $9/month'
  },
  {
    icon: Mail,
    title: 'Business Email Hosting',
    slug: 'business-email',
    description: 'Professional business email hosting with your domain and spam protection.',
    features: ['Custom Domain', 'Spam Protection', 'Calendar Sync', 'Large Storage'],
    price: 'From $5/month'
  },
  {
    icon: Briefcase,
    title: 'IT Consulting',
    slug: 'it-consulting',
    description: 'Expert IT consulting to help your business leverage technology effectively.',
    features: ['Digital Strategy', 'Cloud Migration', 'Security Audit', 'Process Optimization'],
    price: 'From $150/hour'
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    slug: 'cybersecurity',
    description: 'Comprehensive cybersecurity solutions to protect your business from threats.',
    features: ['Threat Detection', 'Penetration Testing', 'Security Audits', 'Incident Response'],
    price: 'From $299/month'
  },
  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    slug: 'cloud-infrastructure',
    description: 'Scalable cloud infrastructure solutions on AWS, Azure, and Google Cloud.',
    features: ['Cloud Architecture', 'Migration', 'DevOps', 'Monitoring'],
    price: 'From $500/month'
  },
  {
    icon: Smartphone,
    title: 'Virtual Numbers',
    slug: 'virtual-numbers',
    description: 'International phone numbers for SMS and calls from 50+ countries.',
    features: ['Global Coverage', 'SMS Enabled', 'Call Forwarding', 'Webhooks'],
    price: 'From $15/month'
  }
];

export default function Services() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="text-emerald-600">Services</span>
            </h1>
            <p className="text-lg text-gray-600">
              Comprehensive technology solutions designed to help your business grow, 
              scale, and succeed in the digital age.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="group h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <div className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
                      <service.icon className="h-6 w-6 text-emerald-600 group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 mr-2 text-emerald-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex items-center justify-between pt-4 border-t">
                      <span className="text-emerald-600 font-semibold">{service.price}</span>
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center text-sm font-medium text-gray-900 hover:text-emerald-600 transition-colors"
                      >
                        Learn More
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-emerald-600 rounded-2xl p-8 lg:p-16 text-center text-white"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Need a Custom Solution?</h2>
            <p className="text-lg text-emerald-100 mb-8 max-w-2xl mx-auto">
              Our team can create tailored solutions to meet your specific business requirements.
            </p>
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
