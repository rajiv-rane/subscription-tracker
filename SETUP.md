# Setup Guide

## Quick Start

### 1. Backend Setup

```bash
# Install dependencies
npm install

# Create environment file
# Copy .env.development.local.example to .env.development.local
# Fill in your MongoDB URI, JWT secret, and other required variables

# Start backend server
npm run dev
```

Backend will run on `http://localhost:5500`

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:5500/api/v1" > .env

# Start frontend dev server
npm run dev
```

Frontend will run on `http://localhost:5173`

## Environment Variables

### Backend (.env.development.local)

Required variables:
- `PORT` - Server port (default: 5500)
- `DB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRES_IN` - Token expiration (e.g., "7d")
- `ARCJET_KEY` - Arcjet API key
- `ARCJET_ENV` - Arcjet environment (LIVE or DRY_RUN)
- `QSTASH_URL` - Upstash QStash URL
- `QSTASH_TOKEN` - Upstash QStash token
- `SERVER_URL` - Your server URL (for workflow callbacks)
- `EMAIL_PASSWORD` - Gmail app password for Nodemailer

### Frontend (.env)

Required variables:
- `VITE_API_URL` - Backend API URL (default: http://localhost:5500/api/v1)

## Testing the Application

1. Start both backend and frontend servers
2. Open `http://localhost:5173` in your browser
3. Sign up for a new account
4. Create a subscription
5. View your dashboard and subscriptions

## Troubleshooting

### CORS Errors
- Make sure backend CORS is configured correctly in `app.js`
- Check that `FRONTEND_URL` matches your frontend URL

### Authentication Issues
- Verify JWT_SECRET is set in backend .env
- Check browser console for token errors
- Clear localStorage if tokens are corrupted

### API Connection Issues
- Verify backend is running on port 5500
- Check `VITE_API_URL` in frontend .env
- Check browser network tab for failed requests

### Database Connection
- Verify MongoDB is running
- Check DB_URI in backend .env
- Ensure MongoDB connection string is correct

