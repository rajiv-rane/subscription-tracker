# Subscription Tracker Frontend

A modern, minimalistic React frontend for the Subscription Tracker application.

## Features

- 🔐 User authentication (Sign up, Sign in)
- 📊 Dashboard with subscription overview
- 📝 Subscription management (Create, Read, Update, Delete)
- 🔍 Search and filter subscriptions
- 📅 Upcoming renewals tracking
- 💰 Spending analytics
- 🎨 Modern, responsive UI with Tailwind CSS

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Axios** - HTTP client
- **React Hook Form** - Form handling
- **Recharts** - Charts (for analytics)
- **Lucide React** - Icons
- **Day.js** - Date handling

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Backend API running on `http://localhost:5500`

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the frontend directory:
```
VITE_API_URL=http://localhost:5500/api/v1
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
frontend/
├── src/
│   ├── components/      # Reusable components
│   │   ├── common/     # Common UI components
│   │   ├── layout/     # Layout components
│   │   ├── auth/       # Authentication components
│   │   └── subscriptions/ # Subscription components
│   ├── pages/          # Page components
│   ├── context/        # React Context providers
│   ├── services/       # API service layer
│   ├── utils/          # Utility functions
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── public/             # Static assets
└── package.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Environment Variables

- `VITE_API_URL` - Backend API base URL (default: `http://localhost:5500/api/v1`)

## Features in Detail

### Authentication
- Secure JWT-based authentication
- Protected routes
- Automatic token refresh handling
- Sign up and sign in pages

### Dashboard
- Overview statistics (total subscriptions, monthly spending, upcoming renewals)
- Quick access to recent subscriptions
- Upcoming renewals list

### Subscription Management
- Create new subscriptions
- Edit existing subscriptions
- Delete subscriptions
- Cancel active subscriptions
- Filter by category and status
- Search functionality

## Design System

- **Primary Color**: #4a90e2 (Blue)
- **Background**: #f4f7fa (Light gray)
- **Typography**: Inter font family
- **Components**: Rounded corners, subtle shadows, smooth transitions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
