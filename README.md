# 📦 Subscription Tracker

A comprehensive full-stack subscription management application that helps users track, manage, and monitor their recurring subscriptions with automated email reminders. Built with modern web technologies, this application provides a seamless experience for keeping track of all your subscriptions in one place.

![License](https://img.shields.io/badge/license-Private-red)
![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![React](https://img.shields.io/badge/React-19-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Latest-brightgreen)

---

## ✨ Features

### 🎯 Core Functionality
- **User Authentication**: Secure JWT-based authentication system with sign-up, sign-in, and sign-out
- **Subscription Management**: Full CRUD operations (Create, Read, Update, Delete) for subscriptions
- **Smart Dashboard**: Real-time overview with statistics including:
  - Total active subscriptions
  - Monthly spending calculations
  - Upcoming renewals tracking
- **Advanced Search & Filter**: Quickly find subscriptions by name, category, or status
- **Automated Email Reminders**: Never miss a renewal with automated email notifications sent at:
  - 7 days before renewal
  - 5 days before renewal
  - 2 days before renewal
  - 1 day before renewal

### 🔒 Security Features
- **Arcjet Protection**: Built-in rate limiting and bot detection
- **Secure Authentication**: Password hashing with bcryptjs
- **JWT Tokens**: Secure token-based authentication
- **CORS Protection**: Configured CORS for frontend communication

### 🎨 User Experience
- **Modern UI**: Clean, responsive design built with Tailwind CSS
- **Real-time Updates**: Instant UI updates for all subscription changes
- **Status Tracking**: Track subscription status (active, cancelled, expired)
- **Multi-currency Support**: Support for USD, EUR, and GBP
- **Flexible Billing**: Support for daily, weekly, monthly, and yearly billing cycles

---

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens), bcryptjs
- **Security**: Arcjet (rate limiting, bot detection)
- **Scheduling**: Upstash Workflow (QStash) for reliable email scheduling
- **Email**: Nodemailer for email notifications
- **Validation**: Built-in Mongoose schema validation

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Forms**: React Hook Form
- **Charts**: Recharts (for analytics visualization)
- **Icons**: Lucide React
- **Date Handling**: Day.js

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 18 or higher
- **npm** (comes with Node.js) or **yarn**
- **MongoDB** database (local or cloud instance like MongoDB Atlas)
- **Git** for version control

### Required Accounts
- **Upstash Account**: For workflow scheduling and email reminders ([Get started](https://upstash.com))
- **Arcjet Account**: For security features ([Get started](https://arcjet.com))
- **Gmail Account**: For sending email notifications (or configure SMTP)

---

## 🚀 Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/rajiv-rane/subscription-tracker.git
cd subscription-tracker
```

### Step 2: Backend Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Create environment file:**
Create a file named `.env.development.local` in the root directory:

```env
# Server Configuration
PORT=5500
NODE_ENV=development
SERVER_URL=http://localhost:5500
FRONTEND_URL=http://localhost:5173

# Database
DB_URI=mongodb://localhost:27017/subscription-tracker
# OR use MongoDB Atlas:
# DB_URI=mongodb+srv://username:password@cluster.mongodb.net/subscription-tracker

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d

# Arcjet Configuration
ARCJET_KEY=your_arcjet_api_key
ARCJET_ENV=DRY_RUN
# Use LIVE for production

# Upstash QStash Configuration
QSTASH_URL=https://qstash.upstash.io/v2/publish
QSTASH_TOKEN=your_qstash_token
QSTASH_CURRENT_SIGNING_KEY=your_current_signing_key
QSTASH_NEXT_SIGNING_KEY=your_next_signing_key

# Email Configuration (Gmail)
EMAIL_PASSWORD=your_gmail_app_password
```

**Note**: Replace all placeholder values with your actual credentials.

3. **Start the backend server:**
```bash
npm run dev
```

The backend API will be running on `http://localhost:5500`

### Step 3: Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create environment file:**
Create a file named `.env` in the `frontend` directory:

```env
VITE_API_URL=http://localhost:5500/api/v1
```

4. **Start the frontend development server:**
```bash
npm run dev
```

The frontend application will be running on `http://localhost:5173`

---

## 📖 Usage Guide

### Getting Started

1. **Access the Application**
   - Open your browser and navigate to `http://localhost:5173`

2. **Create an Account**
   - Click on "Sign Up" to create a new account
   - Provide your name, email, and password
   - You'll be automatically logged in after registration

3. **Add Your First Subscription**
   - Click "Add Subscription" button on the dashboard
   - Fill in the subscription details:
     - Name: Subscription service name (e.g., Netflix, Spotify)
     - Price: Monthly/annual price
     - Currency: USD, EUR, or GBP
     - Frequency: Daily, Weekly, Monthly, or Yearly
     - Category: Choose from Sports, News, Entertainment, Lifestyle, Technology, Finance, Politics, or Other
     - Payment Method: How you pay (Credit Card, PayPal, etc.)
     - Start Date: When you started this subscription
   - Click "Save" to add the subscription

4. **View Your Dashboard**
   - The dashboard shows:
     - Total number of active subscriptions
     - Your monthly spending (calculated from all active subscriptions)
     - Upcoming renewals in the next 7 days
     - List of subscriptions renewing soon

5. **Manage Subscriptions**
   - View all subscriptions in the "Subscriptions" page
   - Use the search bar to find specific subscriptions
   - Filter by status (Active, Cancelled, Expired) or category
   - Edit subscriptions by clicking on them
   - Cancel subscriptions that you no longer use
   - Delete subscriptions permanently

### Email Reminders

The application automatically sends email reminders before subscription renewals:
- **7 days before**: Early reminder
- **5 days before**: Second reminder
- **2 days before**: Final reminder
- **1 day before**: Last-minute reminder

These reminders are scheduled using Upstash Workflow and sent via Nodemailer.

---

## 🎯 Use Cases

### Personal Finance Management
- Track all your subscription expenses in one place
- Monitor monthly spending on subscriptions
- Identify subscriptions you no longer use
- Make informed decisions about cancelling unused services

### Budget Planning
- Calculate total monthly subscription costs
- Plan your monthly budget accordingly
- Avoid unexpected charges
- Track subscription price changes over time

### Organization
- Never miss a renewal date
- Keep track of payment methods used
- Organize subscriptions by category
- Access subscription information anytime, anywhere

### Business Use
- Track team subscriptions (Slack, GitHub, etc.)
- Monitor company software costs
- Manage vendor subscriptions
- Track renewal dates for contract negotiations

---

## 🔌 API Documentation

### Authentication Endpoints

#### Sign Up
```http
POST /api/v1/auth/sign-up
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword123"
}
```

#### Sign In
```http
POST /api/v1/auth/sign-in
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

#### Sign Out
```http
POST /api/v1/auth/sign-out
Authorization: Bearer <token>
```

### Subscription Endpoints

#### Get User Subscriptions
```http
GET /api/v1/subscriptions/user/:userId
Authorization: Bearer <token>
```

#### Get Subscription by ID
```http
GET /api/v1/subscriptions/:id
Authorization: Bearer <token>
```

#### Create Subscription
```http
POST /api/v1/subscriptions
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Netflix",
  "price": 15.99,
  "currency": "USD",
  "frequency": "monthly",
  "category": "entertainment",
  "paymentMethod": "Credit Card",
  "startDate": "2024-01-01T00:00:00.000Z"
}
```

#### Update Subscription
```http
PUT /api/v1/subscriptions/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Netflix Premium",
  "price": 19.99
}
```

#### Cancel Subscription
```http
PUT /api/v1/subscriptions/:id/cancel
Authorization: Bearer <token>
```

#### Delete Subscription
```http
DELETE /api/v1/subscriptions/:id
Authorization: Bearer <token>
```

#### Get Upcoming Renewals
```http
GET /api/v1/subscriptions/upcoming-renewals
Authorization: Bearer <token>
```

---

## 📁 Project Structure

```
subscription-tracker/
├── config/                 # Configuration files
│   ├── arcjet.js          # Arcjet security configuration
│   ├── env.js             # Environment variables loader
│   ├── nodemailer.js      # Email service configuration
│   └── upstash.js         # Upstash workflow configuration
├── controllers/            # Route controllers
│   ├── auth.controller.js
│   ├── subscription.controller.js
│   ├── user.controller.js
│   └── workflow.controller.js
├── database/               # Database connection
│   └── mongodb.js
├── middlewares/            # Express middlewares
│   ├── arcjet.middleware.js
│   ├── auth.middleware.js
│   └── error.middleware.js
├── models/                 # Mongoose models
│   ├── subscription.model.js
│   └── user.model.js
├── routes/                 # API routes
│   ├── auth.routes.js
│   ├── subscription.routes.js
│   ├── user.routes.js
│   └── workflow.routes.js
├── utils/                  # Utility functions
│   ├── email-template.js
│   └── send-email.js
├── frontend/               # React frontend application
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── auth/     # Authentication components
│   │   │   ├── common/   # Reusable UI components
│   │   │   ├── layout/   # Layout components
│   │   │   └── subscriptions/ # Subscription components
│   │   ├── context/       # React Context providers
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service layer
│   │   └── utils/         # Utility functions
│   ├── package.json
│   └── vite.config.js
├── app.js                  # Express app entry point
├── package.json            # Backend dependencies
└── README.md               # This file
```

---

## 🔧 Environment Variables

### Backend (.env.development.local)

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port number | Yes (default: 5500) |
| `NODE_ENV` | Environment (development/production) | Yes |
| `SERVER_URL` | Server URL for workflow callbacks | Yes |
| `FRONTEND_URL` | Frontend URL for CORS | Yes |
| `DB_URI` | MongoDB connection string | Yes |
| `JWT_SECRET` | Secret key for JWT tokens | Yes |
| `JWT_EXPIRES_IN` | JWT token expiration time | Yes (e.g., "7d") |
| `ARCJET_KEY` | Arcjet API key | Yes |
| `ARCJET_ENV` | Arcjet environment (LIVE/DRY_RUN) | Yes |
| `QSTASH_URL` | Upstash QStash URL | Yes |
| `QSTASH_TOKEN` | Upstash QStash token | Yes |
| `QSTASH_CURRENT_SIGNING_KEY` | QStash current signing key | Yes |
| `QSTASH_NEXT_SIGNING_KEY` | QStash next signing key | Yes |
| `EMAIL_PASSWORD` | Gmail app password | Yes |

### Frontend (.env)

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_API_URL` | Backend API URL | Yes |

---

## 🧪 Testing

To test the application:

1. **Start both servers:**
   - Backend: `npm run dev` (root directory)
   - Frontend: `npm run dev` (frontend directory)

2. **Open the application:**
   - Navigate to `http://localhost:5173`

3. **Test the flow:**
   - Sign up for a new account
   - Create a subscription
   - View the dashboard
   - Check email for reminders (if configured)

---

## 🐛 Troubleshooting

### Backend Issues

**Server won't start:**
- Check if port 5500 is available
- Verify all environment variables are set correctly
- Check MongoDB connection string

**Database connection errors:**
- Verify MongoDB is running
- Check `DB_URI` in `.env.development.local`
- Ensure network access if using MongoDB Atlas

**Authentication not working:**
- Verify `JWT_SECRET` is set
- Check token expiration settings
- Clear browser localStorage and cookies

### Frontend Issues

**API connection errors:**
- Verify backend is running on port 5500
- Check `VITE_API_URL` in frontend `.env`
- Check browser console for CORS errors

**Build errors:**
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear npm cache: `npm cache clean --force`

**CORS errors:**
- Verify `FRONTEND_URL` matches your frontend URL in backend `.env`
- Check CORS configuration in `app.js`

### Email Issues

**Emails not sending:**
- Verify Gmail app password is correct
- Check Upstash QStash configuration
- Verify `SERVER_URL` is accessible (use ngrok for local development)
- Check server logs for email errors

---

## 🔒 Security

- Passwords are hashed using bcryptjs
- JWT tokens for secure authentication
- Rate limiting and bot protection via Arcjet
- CORS protection for API endpoints
- Environment variables for sensitive data
- Input validation on all API endpoints

**Important**: Never commit `.env` files or sensitive credentials to version control.

---

## 📝 License

This project is private and proprietary. All rights reserved.

---

## 👤 Author

**Rajiv Rane**
- GitHub: [@rajiv-rane](https://github.com/rajiv-rane)

---

## 🙏 Acknowledgments

- Built with [Express.js](https://expressjs.com/)
- Frontend powered by [React](https://react.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Database: [MongoDB](https://www.mongodb.com/)
- Email scheduling: [Upstash](https://upstash.com/)
- Security: [Arcjet](https://arcjet.com/)

---

## 📞 Support

For issues, questions, or contributions, please open an issue on the GitHub repository.

---

**Made with ❤️ for better subscription management**
