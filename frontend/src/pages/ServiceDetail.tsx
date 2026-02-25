import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const servicesData: Record<string, {
  title: string;
  description: string;
  features: string[];
  benefits: string[];
}> = {
  'cloud-voip': {
    title: 'Cloud VoIP',
    description: 'Enterprise-grade cloud-based VoIP phone system with advanced call routing, IVR, call recording, and analytics.',
    features: ['Call Routing', 'IVR System', 'Call Recording', 'Analytics Dashboard', 'Mobile App', 'API Access'],
    benefits: ['Reduce costs by 60%', 'Scale instantly', 'Work from anywhere', '99.99% uptime']
  },
  'proxy-solutions': {
    title: 'Proxy Solutions',
    description: 'High-quality dedicated and rotating proxies for web scraping, data collection, and anonymity.',
    features: ['Dedicated IPs', 'Rotating Proxies', 'Geo-Targeting', '99.9% Uptime', 'High Speed', 'API Control'],
    benefits: ['Stay anonymous', 'Bypass restrictions', 'Scrape data reliably', 'Global coverage']
  },
  'default': {
    title: 'Service',
    description: 'Professional technology solutions for your business.',
    features: ['Feature 1', 'Feature 2', 'Feature 3'],
    benefits: ['Benefit 1', 'Benefit 2', 'Benefit 3']
  }
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = servicesData[slug || ''] || servicesData.default;

  return (
    <div className="min-h-screen pt-20">
      <section className="py-20 lg:py-32 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">{service.title}</h1>
            <p className="text-lg text-gray-600 mb-8">{service.description}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
                <Link to="/register">Get Started <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/contact">Contact Sales</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Features</h2>
              <ul className="space-y-4">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-emerald-500 mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Benefits</h2>
              <ul className="space-y-4">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-emerald-500 mr-3" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
