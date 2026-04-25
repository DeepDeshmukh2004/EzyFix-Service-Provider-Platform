# 🏠 DoorStepService - Complete Project Setup Guide

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Prerequisites](#prerequisites)
3. [Installation Steps](#installation-steps)
4. [Database Setup](#database-setup)
5. [Configuration Files](#configuration-files)
6. [Running the Project](#running-the-project)
7. [Project Structure](#project-structure)
8. [Key Features](#key-features)
9. [Troubleshooting](#troubleshooting)

---

## 🎯 Project Overview

DoorStepService is a full-stack MERN application for booking home services like plumbing, electrical, cleaning, etc.

**Tech Stack:**
- **Frontend:** React.js + Vite
- **Backend:** Node.js + Express.js
- **Database:** MongoDB (Local with Compass)
- **Authentication:** JWT
- **Email:** Nodemailer (for OTP)

---

## 📦 Prerequisites

Before starting, install:
- **Node.js** (v14+) - [Download](https://nodejs.org/)
- **MongoDB Community Edition** - [Download](https://www.mongodb.com/try/download/community)
- **MongoDB Compass** - [Download](https://www.mongodb.com/try/download/compass)
- **Git** (optional)

---

## 🚀 Installation Steps

### Step 1: Install Backend Dependencies

```bash
cd DoorStepService/api
npm install
```

### Step 2: Install Frontend Dependencies

```bash
cd DoorStepService/client
npm install
```

---

## 🗄️ Database Setup

### Option 1: Using the Setup Script (Recommended)

```bash
cd DoorStepService/api
node setup-database.js
```

This will create:
- ✅ 1 Admin user
- ✅ 5 States (Punjab, Maharashtra, Delhi, Karnataka, Tamil Nadu)
- ✅ 6 Cities with proper state references
- ✅ 4 Categories (Plumbing, Electrical, Cleaning, Carpentry)
- ✅ 4 Subcategories
- ✅ Empty collections for: serviceproviders, users, bookings, feedback

### Option 2: Manual Setup via MongoDB Compass

1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. Create database: `HomeAssist`
4. Run the setup script as shown above

---

## ⚙️ Configuration Files

### Backend Configuration: `api/.env`

```env
# MongoDB Connection String (Local MongoDB Compass)
ATLASDB_URL=mongodb://localhost:27017/HomeAssist

# Email Configuration for OTP Verification
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-char-app-password
EMAIL_SERVICE=gmail

# Server Port
PORT=5000
```

**Important:** 
- Replace `your-email@gmail.com` with your Gmail
- Replace `your-16-char-app-password` with Gmail App Password
- To get Gmail App Password: Google Account → Security → 2-Step Verification → App Passwords

### Frontend Configuration: `client/.env`

```env
VITE_BACKEND_URL=http://localhost:5000
```

---

## 🏃 Running the Project

### Terminal 1: Start Backend

```bash
cd DoorStepService/api
npm run dev
```

**Expected Output:**
```
Server is running on http://localhost:5000
Connected to MongoDB
```

### Terminal 2: Start Frontend

```bash
cd DoorStepService/client
npm run dev
```

**Expected Output:**
```
VITE v5.4.8  ready in 220 ms
➜  Local:   http://localhost:5173/
```

### Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **Admin Login:** http://localhost:5173/admin-login

**Default Admin Credentials:**
- Email: `admin@homeassist.com`
- Password: `admin123`

---

## 📁 Project Structure

```
DoorStepService/
├── api/                          # Backend
│   ├── config/
│   │   └── connection.js         # MongoDB connection
│   ├── controller/
│   │   ├── indexController.js    # Admin & public routes
│   │   ├── serviceProviderController.js
│   │   └── userController.js
│   ├── middlewares/
│   │   ├── authMiddleware.js     # Admin auth
│   │   ├── serviceProviderMiddleware.js
│   │   └── userAuthMiddleware.js
│   ├── utils/
│   │   ├── CloudConfig.js        # Cloudinary config
│   │   └── otpUtils.js           # OTP generation & email
│   ├── .env                      # Environment variables
│   ├── app.js                    # Main server file
│   ├── package.json
│   └── setup-database.js         # Database setup script
│
├── client/                       # Frontend
│   ├── public/
│   │   └── assets/               # Images, icons
│   ├── src/
│   │   ├── components/           # Reusable components
│   │   ├── pages/
│   │   │   ├── admin/            # Admin pages
│   │   │   ├── public/           # Public pages
│   │   │   ├── service_provider/ # Provider pages
│   │   │   └── user/             # User pages
│   │   ├── layout/
│   │   │   ├── AdminLayout.jsx
│   │   │   ├── PublicLayout.jsx
│   │   │   ├── ServiceProviderLayout.jsx
│   │   │   └── UserLayout.jsx
│   │   ├── utils/
│   │   │   ├── config.js         # API URL config
│   │   │   ├── module.js         # Utility functions
│   │   │   └── toasthelper.js    # Toast notifications
│   │   ├── App.jsx               # Main app with routes
│   │   ├── main.jsx              # Entry point
│   │   └── Preloader.jsx         # Loading component
│   ├── .env                      # Frontend env variables
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## 🎨 Key Features

### 1. User Roles
- **Admin:** Manage categories, subcategories, states, cities, users, providers
- **Service Provider:** Register, manage profile, view bookings
- **User/Customer:** Browse services, book appointments, track orders

### 2. Service Flow
```
Home Page
  ↓ (Click "Learn More" on a service)
Category Details Page (Shows subcategories)
  ↓ (Click on a subcategory)
Subcategory Details Page (Shows providers)
  ↓ (Click on a provider)
Book Service Page (Booking form)
  ↓
Confirmation & Payment
```

### 3. Admin Features
- Dashboard with statistics
- Manage categories & subcategories
- Manage states & cities
- Approve/reject service providers
- View all bookings
- Manage users

### 4. Service Provider Features
- Registration with documents
- Profile management
- View assigned bookings
- Update booking status
- Change password

### 5. User Features
- Browse services by category
- View service providers with ratings
- Book services with date/time slots
- Track booking status
- Submit reviews/feedback
- Manage profile

### 6. Authentication & Security
- JWT-based authentication
- Role-based access control
- OTP-based password reset
- Secure password storage

---

## 🔧 Troubleshooting

### Issue: "No such user" when logging in

**Solution:**
1. Make sure MongoDB is running
2. Run the database setup script: `node setup-database.js`
3. Restart both backend and frontend servers
4. Clear browser cache (Ctrl + Shift + R)

### Issue: White screen on frontend

**Solution:**
1. Check if `.env` file exists in `client` folder
2. Restart frontend server (Vite needs restart to read .env)
3. Hard refresh browser (Ctrl + Shift + R)
4. Check browser console for errors (F12)

### Issue: Backend not connecting to MongoDB

**Solution:**
1. Make sure MongoDB service is running:
   ```bash
   net start MongoDB
   ```
2. Open MongoDB Compass and connect to `mongodb://localhost:27017`
3. Check `.env` file has correct connection string

### Issue: OTP emails not sending

**Solution:**
1. Use Gmail App Password (not regular password)
2. Enable 2-Step Verification in Google Account
3. Generate App Password: Google Account → Security → App Passwords
4. Update `EMAIL_PASS` in `.env` with the 16-character code

### Issue: Cities not showing for selected state

**Solution:**
- The `stateId` in city documents must be ObjectId type, not string
- Use the admin panel to add cities (it handles ObjectId correctly)
- Or ensure MongoDB Compass uses `ObjectId("...")` format

### Issue: CORS errors

**Solution:**
- Backend `app.js` is configured to allow `http://localhost:5173`
- If using different port, update CORS settings in `api/app.js`

---

## 📝 Important Notes

1. **Both servers must run simultaneously** for the app to work
2. **MongoDB must be running** before starting the backend
3. **Environment variables** are read only at server startup (restart after changes)
4. **Admin panel** is the easiest way to add data (categories, cities, etc.)
5. **Service providers** need admin approval before appearing in listings
6. **Users must be logged in** to book services

---

## 🔑 Default Credentials

### Admin
- Email: `admin@homeassist.com`
- Password: `admin123`

### Test User (Create via registration)
- Register at: http://localhost:5173/user/registeruser

### Test Service Provider (Create via registration)
- Register at: http://localhost:5173/serviceprovider

---

## 📞 Quick Commands Reference

| Action | Command |
|--------|---------|
| Setup database | `cd api && node setup-database.js` |
| Start backend | `cd api && npm run dev` |
| Start frontend | `cd client && npm run dev` |
| Install backend deps | `cd api && npm install` |
| Install frontend deps | `cd client && npm install` |
| Test admin exists | `cd api && node test-admin.js` |

---

## 🎯 Next Steps After Setup

1. ✅ Login to admin panel
2. ✅ Add more categories/subcategories via admin panel
3. ✅ Register as a service provider
4. ✅ Admin approves the provider
5. ✅ Register as a user
6. ✅ Browse services and book an appointment
7. ✅ Provider updates booking status
8. ✅ User submits feedback

---

## 🚀 You're All Set!

Your DoorStepService application is now ready to use. Both servers should be running, and you can access the application at http://localhost:5173

Happy coding! 🎉
