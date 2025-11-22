# Subscription Tracker - Full Stack Application

A complete subscription management application with backend API and modern React frontend.

## Project Structure

```
subscription-tracker-full/
├── frontend/          # React + Vite frontend application
├── controllers/       # Backend controllers
├── models/           # Database models
├── routes/           # API routes
├── middlewares/      # Express middlewares
├── config/           # Configuration files
├── utils/            # Utility functions
└── app.js            # Express app entry point
```

## Features

### Backend
- ✅ JWT-based authentication
- ✅ Subscription CRUD operations
- ✅ Upstash Workflow for email reminders
- ✅ Arcjet security (rate limiting, bot detection)
- ✅ Nodemailer email notifications
- ✅ MongoDB database
- ✅ CORS enabled for frontend

### Frontend
- ✅ Modern React UI with Tailwind CSS
- ✅ User authentication (Sign up/Sign in)
- ✅ Dashboard with statistics
- ✅ Subscription management
- ✅ Search and filter functionality
- ✅ Responsive design

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB database
- Upstash account (for workflows)
- Arcjet account (for security)
- Gmail account (for email sending)

### Backend Setup

1. Navigate to the root directory:
```bash
cd subscription-tracker-full
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file `.env.development.local`:
```env
PORT=5500
NODE_ENV=development
SERVER_URL=http://localhost:5500
DB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
ARCJET_KEY=your_arcjet_key
ARCJET_ENV=LIVE
QSTASH_URL=your_qstash_url
QSTASH_TOKEN=your_qstash_token
QSTASH_CURRENT_SIGNING_KEY=your_signing_key
QSTASH_NEXT_SIGNING_KEY=your_next_signing_key
EMAIL_PASSWORD=your_gmail_app_password
FRONTEND_URL=http://localhost:5173
```

4. Start the backend server:
```bash
npm run dev
```

The API will be available at `http://localhost:5500`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
VITE_API_URL=http://localhost:5500/api/v1
```

4. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Usage

1. **Sign Up**: Create a new account at `/signup`
2. **Sign In**: Login at `/login`
3. **Dashboard**: View overview of your subscriptions
4. **Subscriptions**: Manage your subscriptions (add, edit, delete, cancel)
5. **Email Reminders**: Automatically receive email reminders 7, 5, 2, and 1 day before renewal

## API Endpoints

### Authentication
- `POST /api/v1/auth/sign-up` - Create new user
- `POST /api/v1/auth/sign-in` - Sign in user
- `POST /api/v1/auth/sign-out` - Sign out user

### Subscriptions
- `GET /api/v1/subscriptions/user/:id` - Get user subscriptions
- `POST /api/v1/subscriptions` - Create subscription
- `PUT /api/v1/subscriptions/:id` - Update subscription
- `DELETE /api/v1/subscriptions/:id` - Delete subscription
- `PUT /api/v1/subscriptions/:id/cancel` - Cancel subscription

### Workflows
- `POST /api/v1/workflows/subscription/reminder` - Trigger reminder workflow

## Technology Stack

### Backend
- Express.js
- MongoDB with Mongoose
- JWT authentication
- Upstash Workflow
- Arcjet security
- Nodemailer

### Frontend
- React 19
- Vite
- Tailwind CSS
- React Router
- Axios
- React Hook Form
- Recharts
- Lucide React

## Development

### Backend Development
```bash
npm run dev  # Start with nodemon (auto-reload)
npm start    # Start production server
```

### Frontend Development
```bash
cd frontend
npm run dev  # Start Vite dev server
npm run build  # Build for production
npm run preview  # Preview production build
```

## Environment Variables

### Backend (.env.development.local)
- `PORT` - Server port (default: 5500)
- `NODE_ENV` - Environment (development/production)
- `SERVER_URL` - Server URL for workflows
- `DB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT secret key
- `JWT_EXPIRES_IN` - JWT expiration time
- `ARCJET_KEY` - Arcjet API key
- `ARCJET_ENV` - Arcjet environment (LIVE/DRY_RUN)
- `QSTASH_URL` - Upstash QStash URL
- `QSTASH_TOKEN` - Upstash QStash token
- `QSTASH_CURRENT_SIGNING_KEY` - QStash signing key
- `QSTASH_NEXT_SIGNING_KEY` - QStash next signing key
- `EMAIL_PASSWORD` - Gmail app password
- `FRONTEND_URL` - Frontend URL for CORS

### Frontend (.env)
- `VITE_API_URL` - Backend API URL

## License

Private project

