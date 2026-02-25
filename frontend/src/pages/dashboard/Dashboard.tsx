import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Package,
  CreditCard,
  Phone,
  Globe,
  Smartphone,
  TrendingUp,
  Bell
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const quickStats = [
  { name: 'Active Services', value: '5', icon: Package, href: '/dashboard/services' },
  { name: 'Subscriptions', value: '3', icon: CreditCard, href: '/dashboard/subscriptions' },
  { name: 'Call Minutes', value: '2,450', icon: Phone, href: '/dashboard/calls' },
  { name: 'Active Proxies', value: '8', icon: Globe, href: '/dashboard/proxies' },
];

const recentActivity = [
  { type: 'call', message: 'Outgoing call to +254712345678', time: '2 minutes ago' },
  { type: 'subscription', message: 'Subscription renewed: Cloud VoIP', time: '1 hour ago' },
  { type: 'proxy', message: 'New proxy created: US-CA-01', time: '3 hours ago' },
  { type: 'payment', message: 'Payment received: $49.00', time: '1 day ago' },
];

const notifications = [
  { title: 'System Maintenance', message: 'Scheduled maintenance on Dec 15', type: 'info' },
  { title: 'New Feature', message: 'AI Automation is now available', type: 'success' },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Welcome back!</h1>
        <p className="text-gray-600 mt-1">Here's what's happening with your account today.</p>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link to={stat.href}>
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{stat.name}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                      <stat.icon className="h-5 w-5 text-emerald-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Activity</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/dashboard/services">View All</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b last:border-0">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                        <TrendingUp className="h-4 w-4 text-gray-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Notifications</CardTitle>
              <Bell className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {notifications.map((notification, index) => (
                  <div key={index} className="p-4 bg-emerald-50 rounded-lg">
                    <p className="font-medium text-emerald-900">{notification.title}</p>
                    <p className="text-sm text-emerald-700 mt-1">{notification.message}</p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4" asChild>
                <Link to="/dashboard/settings">Manage Preferences</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { name: 'New Proxy', href: '/dashboard/proxies', icon: Globe },
            { name: 'Buy Number', href: '/dashboard/numbers', icon: Smartphone },
            { name: 'View Calls', href: '/dashboard/calls', icon: Phone },
            { name: 'Get Support', href: '/dashboard/tickets', icon: Bell },
          ].map((action) => (
            <Link
              key={action.name}
              to={action.href}
              className="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-lg hover:border-emerald-500 hover:shadow-md transition-all"
            >
              <action.icon className="h-5 w-5 mr-2 text-emerald-600" />
              <span className="font-medium text-gray-900">{action.name}</span>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
