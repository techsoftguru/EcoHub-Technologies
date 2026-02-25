import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { ThemeProvider } from '@/components/theme-provider';

// Layouts
import MainLayout from '@/layouts/MainLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import AdminLayout from '@/layouts/AdminLayout';

// Public Pages
import Home from '@/pages/Home';
import About from '@/pages/About';
import Services from '@/pages/Services';
import ServiceDetail from '@/pages/ServiceDetail';
import Pricing from '@/pages/Pricing';
import Contact from '@/pages/Contact';
import Blog from '@/pages/Blog';
import Careers from '@/pages/Careers';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';

// Legal Pages
import Privacy from '@/pages/Privacy';
import Terms from '@/pages/Terms';
import Cookies from '@/pages/Cookies';
import GDPR from '@/pages/GDPR';

// Support Pages
import Help from '@/pages/Help';
import Documentation from '@/pages/Documentation';
import APIReference from '@/pages/APIReference';
import Status from '@/pages/Status';

// Dashboard Pages
import Dashboard from '@/pages/dashboard/Dashboard';
import MyServices from '@/pages/dashboard/MyServices';
import Subscriptions from '@/pages/dashboard/Subscriptions';
import Billing from '@/pages/dashboard/Billing';
import CallLogs from '@/pages/dashboard/CallLogs';
import MyProxies from '@/pages/dashboard/MyProxies';
import MyNumbers from '@/pages/dashboard/MyNumbers';
import AIAutomations from '@/pages/dashboard/AIAutomations';
import SupportTickets from '@/pages/dashboard/SupportTickets';
import Profile from '@/pages/dashboard/Profile';
import Settings from '@/pages/dashboard/Settings';

// Admin Pages
import AdminDashboard from '@/pages/admin/AdminDashboard';
import Users from '@/pages/admin/Users';
import AdminServices from '@/pages/admin/AdminServices';
import AdminSubscriptions from '@/pages/admin/AdminSubscriptions';
import AdminTransactions from '@/pages/admin/AdminTransactions';
import AdminTickets from '@/pages/admin/AdminTickets';
import AdminAnalytics from '@/pages/admin/AdminAnalytics';
import AdminSettings from '@/pages/admin/AdminSettings';

// Components
import WhatsAppButton from '@/components/WhatsAppButton';
import ProtectedRoute from '@/components/ProtectedRoute';

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="ecohub-theme">
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            
            {/* Legal */}
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/cookies" element={<Cookies />} />
            <Route path="/gdpr" element={<GDPR />} />
            
            {/* Support */}
            <Route path="/help" element={<Help />} />
            <Route path="/documentation" element={<Documentation />} />
            <Route path="/api-reference" element={<APIReference />} />
            <Route path="/status" element={<Status />} />
          </Route>

          {/* Dashboard Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/dashboard/services" element={<MyServices />} />
              <Route path="/dashboard/subscriptions" element={<Subscriptions />} />
              <Route path="/dashboard/billing" element={<Billing />} />
              <Route path="/dashboard/calls" element={<CallLogs />} />
              <Route path="/dashboard/proxies" element={<MyProxies />} />
              <Route path="/dashboard/numbers" element={<MyNumbers />} />
              <Route path="/dashboard/ai-automation" element={<AIAutomations />} />
              <Route path="/dashboard/tickets" element={<SupportTickets />} />
              <Route path="/dashboard/profile" element={<Profile />} />
              <Route path="/dashboard/settings" element={<Settings />} />
            </Route>
          </Route>

          {/* Admin Routes */}
          <Route element={<ProtectedRoute requireAdmin />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<Users />} />
              <Route path="/admin/services" element={<AdminServices />} />
              <Route path="/admin/subscriptions" element={<AdminSubscriptions />} />
              <Route path="/admin/transactions" element={<AdminTransactions />} />
              <Route path="/admin/tickets" element={<AdminTickets />} />
              <Route path="/admin/analytics" element={<AdminAnalytics />} />
              <Route path="/admin/settings" element={<AdminSettings />} />
            </Route>
          </Route>
        </Routes>
      </Router>
      
      <Toaster 
        position="top-right" 
        richColors 
        closeButton
        toastOptions={{
          style: {
            fontFamily: 'Inter, sans-serif',
          },
        }}
      />
      <WhatsAppButton />
    </ThemeProvider>
  );
}

export default App;
