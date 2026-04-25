# 🏠 EzyFix - Doorstep Service Platform

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.3.1-blue)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> A comprehensive home service booking platform connecting customers with verified service providers for plumbing, electrical, cleaning, appliance repair, and more.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Git Workflow](#git-workflow)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

**EzyFix** is a full-stack web application that simplifies the process of booking home services. The platform features three distinct user roles:

- **👨‍💼 Admin**: Manages the entire platform, approves service providers, and oversees operations
- **🔧 Service Providers**: Offer services, manage bookings, and update availability
- **👤 Customers**: Browse services, book providers, and track service requests

---

## ✨ Features

### For Customers
- 🔍 Browse services by category and location
- 📅 Real-time slot booking system
- 💳 Secure payment integration (Razorpay)
- ⭐ Rate and review service providers
- 📱 Track booking status in real-time
- 🔔 Email notifications for booking updates

### For Service Providers
- 📝 Easy registration and profile management
- 📊 Dashboard to manage bookings
- ⏰ Set working hours and availability
- 💰 Pricing management
- 📸 Upload service photos and documents
- 📈 View booking history and earnings

### For Admins
- 👥 User and provider management
- 🏷️ Category and subcategory management
- 🌍 State and city management
- ✅ Approve/reject service provider applications
- 📊 View platform analytics
- 🔒 Secure authentication system

---

## 🛠️ Technology Stack

### Frontend
- **React 18.3.1** - UI library
- **Vite 5.3.4** - Build tool
- **React Router 6.27.0** - Routing
- **Axios 1.7.7** - HTTP client
- **React Bootstrap 2.10.5** - UI components
- **React Hook Form 7.53.0** - Form handling
- **React Toastify 10.0.6** - Notifications
- **Razorpay Integration** - Payment gateway

### Backend
- **Node.js** - Runtime environment
- **Express 4.21.1** - Web framework
- **MongoDB 6.9.0** - Database
- **Mongoose 8.8.4** - ODM
- **JWT 9.0.2** - Authentication
- **Nodemailer 6.9.15** - Email service
- **Cloudinary 2.5.1** - Image storage
- **Express File Upload 1.5.1** - File handling

### DevOps & Tools
- **Git** - Version control
- **MongoDB Atlas** - Cloud database
- **Vercel** - Deployment platform
- **Nodemon** - Development server

---

## 📁 Project Structure

```
EzyFix/
├── api/                          # Backend (Node.js + Express)
│   ├── config/
│   │   └── connection.js         # MongoDB connection
│   ├── controller/
│   │   ├── indexController.js    # Admin & public routes
│   │   ├── userController.js     # User operations
│   │   └── serviceProviderController.js
│   ├── middlewares/
│   │   ├── authMiddleware.js     # Admin authentication
│   │   ├── userAuthMiddleware.js # User authentication
│   │   └── serviceProviderMiddleware.js
│   ├── utils/
│   │   ├── CloudConfig.js        # Cloudinary setup
│   │   └── otpUtils.js           # OTP generation
│   ├── public/images/            # Uploaded images
│   ├── seed.js                   # Database seeding
│   ├── app.js                    # Main server file
│   ├── package.json
│   └── .env                      # Environment variables
│
├── client/                       # Frontend (React + Vite)
│   ├── public/
│   │   └── assets/               # Static assets
│   ├── src/
│   │   ├── components/           # Reusable components
│   │   ├── layout/               # Layout components
│   │   ├── pages/
│   │   │   ├── admin/            # Admin pages
│   │   │   ├── user/             # User pages
│   │   │   ├── service_provider/ # Provider pages
│   │   │   └── public/           # Public pages
│   │   ├── utils/
│   │   │   └── config.js         # API configuration
│   │   ├── App.jsx               # Main app component
│   │   └── main.jsx              # Entry point
│   ├── package.json
│   └── .env                      # Environment variables
│
├── .gitignore                    # Git ignore rules
├── README.md                     # Project documentation
└── GIT_WORKFLOW.md               # Git workflow guide
```

---

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- Git

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/ezyfix.git
cd ezyfix
```

### Step 2: Install Backend Dependencies
```bash
cd api
npm install
```

### Step 3: Install Frontend Dependencies
```bash
cd ../client
npm install
```

---

## ⚙️ Configuration

### Backend Configuration (`api/.env`)
```env
# MongoDB Connection
ATLASDB_URL=mongodb+srv://username:password@cluster.mongodb.net/HomeAssist

# Email Configuration (for OTP)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_SERVICE=gmail

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Server Port
PORT=5000
```

### Frontend Configuration (`client/.env`)
```env
VITE_BACKEND_URL=http://localhost:5000
```

---

## 🏃 Running the Application

### Development Mode

#### Terminal 1 - Backend
```bash
cd api
npm run dev
```
Server runs on: `http://localhost:5000`

#### Terminal 2 - Frontend
```bash
cd client
npm run dev
```
Frontend runs on: `http://localhost:5173`

### Seed Database (First Time Only)
```bash
cd api
node seed.js
```

This creates:
- Admin account
- Sample states and cities
- Service categories and subcategories
- Sample service provider
- Sample user

### Default Login Credentials

**Admin**
- URL: `http://localhost:5173/admin-login`
- Email: `admin@doorstep.com`
- Password: `admin123`

**Service Provider**
- URL: `http://localhost:5173/serviceprovider/login`
- Email: `provider@doorstep.com`
- Password: `provider123`

**User**
- URL: `http://localhost:5173/user-login`
- Email: `user@doorstep.com`
- Password: `user123`

---

## 🌿 Git Workflow

### Branching Strategy

We follow **Git Flow** branching model:

```
main (production-ready code)
  ├── feature-ui-update
  ├── feature-booking-system
  └── bugfix-login-error
```

### Branch Naming Convention
- `feature-*` - New features
- `bugfix-*` - Bug fixes
- `hotfix-*` - Critical production fixes
- `release-*` - Release preparation

### Commit Message Convention
```
<type>: <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Example:**
```
feat: add real-time slot booking system

- Implemented hourly slot generation
- Added slot conflict detection
- Integrated with provider availability

Closes #123
```

### Workflow Commands

See [GIT_WORKFLOW.md](GIT_WORKFLOW.md) for detailed Git workflow guide.

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000
```

### Authentication
All protected routes require JWT token in headers:
```
Authorization: Bearer <token>
```

### Key Endpoints

#### Admin Routes
- `POST /admin-login` - Admin login
- `GET /admin/providerinfo` - Get all providers
- `POST /managecategory` - Create category
- `GET /managecategory` - Get all categories

#### User Routes
- `POST /user-registration` - User registration
- `POST /user-login` - User login
- `POST /user-booking` - Create booking
- `GET /userbookingdata` - Get user bookings

#### Service Provider Routes
- `POST /serviceprovider` - Provider registration
- `POST /serviceproviderlogin` - Provider login
- `GET /providerbookingdata` - Get provider bookings
- `POST /check-available-slots` - Check slot availability

#### Public Routes
- `GET /managecategory` - Get all categories
- `GET /providerinfo` - Get all providers
- `GET /subcatprovider/:id` - Get providers by subcategory

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

- **Project Lead**: Your Name
- **Backend Developer**: Your Name
- **Frontend Developer**: Your Name
- **Database Administrator**: Your Name

---

## 📞 Support

For support, email support@ezyfix.com or join our Slack channel.

---

## 🙏 Acknowledgments

- MongoDB Atlas for cloud database
- Cloudinary for image storage
- Razorpay for payment integration
- All open-source contributors

---

**Made with ❤️ by EzyFix Team**
