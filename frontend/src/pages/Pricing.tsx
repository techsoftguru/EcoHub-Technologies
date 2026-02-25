import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const plans = [
  {
    name: 'Starter',
    price: 29,
    description: 'Perfect for small teams getting started',
    features: ['5 phone lines', '1000 minutes', 'Basic IVR', 'Email support'],
    cta: 'Get Started'
  },
  {
    name: 'Business',
    price: 99,
    description: 'Best for growing companies',
    features: ['20 phone lines', '5000 minutes', 'Advanced IVR', 'API access', 'Priority support'],
    cta: 'Start Free Trial',
    popular: true
  },
  {
    name: 'Enterprise',
    price: 299,
    description: 'For large organizations',
    features: ['Unlimited lines', 'Unlimited minutes', 'Custom IVR', 'Full API', '24/7 support'],
    cta: 'Contact Sales'
  }
];

export default function Pricing() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-20 lg:py-32 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Simple, Transparent <span className="text-emerald-600">Pricing</span>
            </h1>
            <p className="text-lg text-gray-600">
              Choose the plan that fits your business needs. No hidden fees.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`rounded-2xl p-8 ${
                  plan.popular
                    ? 'bg-emerald-600 text-white ring-4 ring-emerald-200'
                    : 'bg-white border border-gray-200'
                }`}
              >
                {plan.popular && (
                  <span className="inline-block px-3 py-1 bg-emerald-500 text-white text-sm rounded-full mb-4">
                    Most Popular
                  </span>
                )}
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className={`mt-2 ${plan.popular ? 'text-emerald-100' : 'text-gray-600'}`}>
                  {plan.description}
                </p>
                <div className="mt-6">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className={plan.popular ? 'text-emerald-100' : 'text-gray-500'}>/month</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className={`h-5 w-5 mr-2 ${plan.popular ? 'text-emerald-200' : 'text-emerald-500'}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full mt-8 ${
                    plan.popular
                      ? 'bg-white text-emerald-600 hover:bg-gray-100'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700'
                  }`}
                  asChild
                >
                  <Link to="/register">{plan.cta}</Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
