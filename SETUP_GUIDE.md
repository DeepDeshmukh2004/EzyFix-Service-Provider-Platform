# DoorStepService - Setup & Run Guide

## Prerequisites

Before running this project, ensure you have the following installed:

1. **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
2. **MongoDB** - Choose one option:
   - **Option A**: MongoDB Compass (Local) - [Download](https://www.mongodb.com/try/download/compass)
   - **Option B**: MongoDB Atlas (Cloud) - [Sign up](https://www.mongodb.com/cloud/atlas)
3. **Git** (optional, for version control)

## Project Structure

```
DoorStepService/
├── api/          # Backend (Node.js + Express + MongoDB)
└── client/       # Frontend (React + Vite)
```

## Setup Instructions

### Step 1: Install Dependencies

Open your terminal and navigate to the project root:

```bash
cd DoorStepService
```

#### Install Backend Dependencies
```bash
cd api
npm install
```

#### Install Frontend Dependencies
```bash
cd ../client
npm install
```

### Step 2: Configure Environment Variables

The `.env` files are already configured for local development:

**Backend (`api/.env`):**
- MongoDB: `mongodb://localhost:27017/HomeAssist`
- Port: `5000`
- Email configured for OTP (Gmail)

**Frontend (`client/.env`):**
- Backend URL: `http://localhost:5000`

**Note:** If you want to use MongoDB Atlas instead of local MongoDB:
1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get your connection string
3. Update `ATLASDB_URL` in `api/.env` with your Atlas connection string

### Step 3: Start MongoDB (if using local MongoDB)

If using MongoDB Compass:
1. Open MongoDB Compass
2. Connect to `mongodb://localhost:27017`
3. The database `HomeAssist` will be created automatically when you start the backend

### Step 4: Run the Application

You need to run both backend and frontend in separate terminals.

#### Terminal 1 - Start Backend Server

```bash
cd DoorStepService/api
npm run dev
```

You should see:
```
Server is running on http://localhost:5000
Connected to MongoDB
```

#### Terminal 2 - Start Frontend Development Server

```bash
cd DoorStepService/client
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Step 5: Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

## Default Access

### Admin Login
To create an admin account, you'll need to:
1. First, manually insert an admin document in MongoDB, OR
2. Use the registration endpoint (if available)

### Service Provider Registration
- Navigate to: http://localhost:5173/serviceprovider
- Fill in the registration form
- Wait for admin approval

### User Registration
- Navigate to: http://localhost:5173/user/registeruser
- Complete the registration form

## Database Collections

The application uses these MongoDB collections:
- `admin` - Admin users
- `user` - Customer users
- `ServiceProvider` - Service providers
- `category` - Service categories
- `subcategory` - Service subcategories
- `state` - States/regions
- `city` - Cities
- `Booking` - Booking records
- `Booking-Details` - Booking time slots
- `feedback` - User reviews

## Troubleshooting

### Backend won't start
- **Error: "Database connection failed"**
  - Ensure MongoDB is running
  - Check connection string in `api/.env`
  - For local MongoDB: Make sure MongoDB service is started

### Frontend won't connect to backend
- **Error: Network errors or CORS issues**
  - Ensure backend is running on port 5000
  - Check `VITE_BACKEND_URL` in `client/.env`
  - Clear browser cache and restart

### Port already in use
- **Backend (5000)**: Change `PORT` in `api/.env`
- **Frontend (5173)**: Vite will automatically use next available port

### MongoDB Connection Issues
- **Local MongoDB**: Ensure MongoDB service is running
  - Windows: Check Services → MongoDB Server
  - Mac: `brew services start mongodb-community`
  - Linux: `sudo systemctl start mongod`

## Available Scripts

### Backend (api/)
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon (auto-restart)

### Frontend (client/)
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features to Test

1. **Admin Panel** (http://localhost:5173/admin-login)
   - Manage categories, subcategories
   - Manage states and cities
   - Approve service providers
   - View all bookings

2. **Service Provider** (http://localhost:5173/serviceprovider/login)
   - Register and login
   - Set availability and pricing
   - View assigned bookings
   - Update booking status

3. **Customer/User** (http://localhost:5173/user-login)
   - Browse services
   - Book service providers
   - Select time slots
   - Track orders
   - Submit reviews

## Next Steps

1. **Seed Initial Data**: You may want to add some initial categories, states, and cities
2. **Create Admin Account**: Manually insert an admin document in MongoDB
3. **Test Booking Flow**: Register as both provider and user to test the complete flow

## Support

For issues or questions:
- Check MongoDB connection
- Verify all dependencies are installed
- Ensure both servers are running
- Check browser console for frontend errors
- Check terminal for backend errors

## Production Deployment

This project is configured for Vercel deployment:
- Backend: Deploy `api/` folder to Vercel
- Frontend: Deploy `client/` folder to Vercel
- Update environment variables in Vercel dashboard
- Update CORS origins in `api/app.js`
