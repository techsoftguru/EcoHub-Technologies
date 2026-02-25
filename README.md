# Ecohub Technologies - Fullstack SaaS Platform

A comprehensive fullstack SaaS platform for Ecohub Technologies, providing enterprise cloud solutions, VoIP services, proxy solutions, virtual numbers, AI automation, and more.

## 🚀 Live Demo

**Frontend:** https://qpqi7mqcfykkc.ok.kimi.link

## 📁 Project Structure

```
/mnt/okcomputer/output/
├── app/                    # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── layouts/        # Page layouts
│   │   ├── pages/          # Page components
│   │   │   ├── dashboard/  # User dashboard pages
│   │   │   └── admin/      # Admin panel pages
│   │   ├── store/          # Zustand state management
│   │   └── App.tsx         # Main app component
│   ├── dist/               # Production build
│   └── package.json
│
└── backend/                # Node.js Backend
    ├── src/
    │   ├── models/         # MongoDB models
    │   ├── routes/         # API routes
    │   ├── middleware/     # Auth middleware
    │   └── config/         # Configuration
    ├── database/           # Seed scripts
    ├── server.js           # Entry point
    └── package.json
```

## 🛠️ Tech Stack

### Frontend
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS
- shadcn/ui components
- Framer Motion (animations)
- Zustand (state management)
- React Router DOM

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Stripe Payment Integration
- Express Validator

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB

### Frontend Setup

```bash
cd /mnt/okcomputer/output/app
npm install
npm run dev
```

### Backend Setup

```bash
cd /mnt/okcomputer/output/backend
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
nano .env

# Seed the database
npm run seed

# Start the server
npm run dev
```

### Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ecohub_technologies
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_key
```

## 📋 Features

### Core Services
1. **Cloud VoIP** - Enterprise phone system with IVR, call recording, analytics
2. **Proxy Solutions** - Dedicated and rotating proxies from 50+ countries
3. **Virtual Numbers** - International phone numbers for SMS and calls
4. **AI Automation** - Chatbots and workflow automation
5. **Enterprise SaaS** - Project management and analytics tools
6. **Web Development** - Custom websites and applications
7. **Mobile App Development** - iOS and Android apps
8. **Web Hosting** - Reliable hosting with 99.9% uptime
9. **Business Email** - Professional email hosting
10. **IT Consulting** - Technology strategy and implementation
11. **Cybersecurity** - Threat detection and security audits
12. **Cloud Infrastructure** - AWS, Azure, GCP solutions

### User Features
- User registration and authentication (JWT)
- Dashboard with service management
- Subscription management
- Billing and payment history
- Call logs and proxy management
- Virtual number management
- AI automation configuration
- Support ticket system
- Profile and settings

### Admin Features
- Admin dashboard with analytics
- User management (CRUD)
- Service management
- Subscription oversight
- Transaction monitoring
- Support ticket management
- System activity logs
- Revenue analytics

## 🔐 Authentication

Default credentials after seeding:
- **Admin:** admin@ecohub.co.ke / Admin123!
- **Test User:** test@example.com / Test123!

## 📝 API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Users
- `GET /api/users` - Get all users (admin)
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:slug` - Get service by slug
- `POST /api/services` - Create service (admin)

### Subscriptions
- `GET /api/subscriptions` - Get user subscriptions
- `POST /api/subscriptions` - Create subscription
- `PUT /api/subscriptions/:id/cancel` - Cancel subscription

### Payments
- `POST /api/payments/create-intent` - Create payment intent
- `GET /api/payments/transactions` - Get transactions

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/users` - Manage users
- `GET /api/admin/analytics` - System analytics

## 🎨 Design System

- **Primary Color:** Emerald (#10B981)
- **Secondary Color:** Teal (#14B8A6)
- **Font:** Inter
- **Border Radius:** 0.625rem
- **Shadows:** Tailwind default shadows

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🚢 Deployment

### Frontend (Vercel/Netlify)
```bash
cd app
npm run build
# Deploy dist/ folder
```

### Backend (Heroku/Render/Railway)
```bash
cd backend
# Set environment variables
# Deploy with Git
```

### MongoDB
Use MongoDB Atlas for production database.

## 📞 Contact

- **Email:** ecohubtechnologies@gmail.com
- **Phone:** 0112 870 234
- **Address:** Kimathi Street, Nairobi CBD, Kenya

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

Built with ❤️ by Ecohub Technologies
