# 🏗️ DoorStepService - System Architecture & Email Configuration

## 📧 Email Configuration System

### **Overview**
The project uses **Nodemailer** library to send OTP (One-Time Password) emails for password reset functionality.

---

### **Email Configuration Components:**

#### 1. **Environment Variables** (`.env` file)
```env
EMAIL_USER=your-email@gmail.com      # Gmail account
EMAIL_PASS=your-16-char-app-password # Gmail App Password
EMAIL_SERVICE=gmail                   # Email service provider
```

#### 2. **OTP Utility Module** (`api/utils/otpUtils.js`)

**Two Main Functions:**

**a) `generateOTP()`**
- Generates a random 6-digit OTP
- Uses `Math.random()` to create numbers between 100000-999999
- Returns OTP as a string

```javascript
function generateOTP() {
    const otp = Math.floor(100000 + Math.random() * 900000);
    return otp.toString(); 
}
```

**b) `sendOTPEmail(email, otp)`**
- Creates a Nodemailer transporter with Gmail SMTP
- Configures email credentials from environment variables
- Sends email with OTP to the user
- Returns success/error response

```javascript
async function sendOTPEmail(email, otp) {
    // Create transporter with Gmail SMTP
    let transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  
    // Email content
    let mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Your OTP Code',
      text: `Your OTP code is: ${otp}`
    };
  
    // Send email
    await transporter.sendMail(mailOptions);
}
```

---

### **Email Flow for Password Reset:**

```
User Clicks "Forgot Password"
         ↓
Enters Email Address
         ↓
Backend generates 6-digit OTP
         ↓
OTP stored in database (user.otp field)
         ↓
Email sent via Nodemailer (Gmail SMTP)
         ↓
User receives email with OTP
         ↓
User enters OTP on verification page
         ↓
Backend verifies OTP matches database
         ↓
If valid: Allow password reset
If invalid: Show error
```

---

### **Why Gmail App Password?**

Google requires **App Passwords** for security:
1. Regular Gmail password won't work with SMTP
2. App Password is a 16-character code
3. Generated from: Google Account → Security → 2-Step Verification → App Passwords
4. More secure than using actual password

---

### **Email Configuration in Controllers:**

**Example: Admin Forgot Password**
```javascript
// 1. User submits email
const { email } = req.body;

// 2. Find user in database
const user = await db.collection("admin").findOne({ email });

// 3. Generate OTP
const otp = generateOTP();

// 4. Store OTP in database
await db.collection("admin").updateOne(
  { email },
  { $set: { otp } }
);

// 5. Send OTP via email
const emailResult = await sendOTPEmail(email, otp);

// 6. Return response
res.json({ error: false, message: "OTP sent to email" });
```

---

## 🏗️ System Architecture

### **Architecture Type: 3-Tier MERN Stack**

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT TIER                          │
│              (React.js + Vite Frontend)                 │
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐            │
│  │  Public  │  │  Admin   │  │ Provider │            │
│  │  Pages   │  │  Panel   │  │  Panel   │            │
│  └──────────┘  └──────────┘  └──────────┘            │
│                                                         │
│  Components: Navbar, Footer, Forms, etc.               │
│  State Management: React Hooks, Context API            │
│  Routing: React Router DOM                             │
└─────────────────────────────────────────────────────────┘
                         ↕ HTTP/HTTPS (Axios)
┌─────────────────────────────────────────────────────────┐
│                   APPLICATION TIER                      │
│              (Node.js + Express.js Backend)             │
│                                                         │
│  ┌──────────────────────────────────────────────────┐  │
│  │              API Routes (app.js)                 │  │
│  │  /admin-login, /user-login, /serviceprovider    │  │
│  └──────────────────────────────────────────────────┘  │
│                         ↓                               │
│  ┌──────────────────────────────────────────────────┐  │
│  │              Middlewares                         │  │
│  │  - adminAuthMiddleware (JWT verification)       │  │
│  │  - userAuthMiddleware                           │  │
│  │  - serviceProviderMiddleware                    │  │
│  └──────────────────────────────────────────────────┘  │
│                         ↓                               │
│  ┌──────────────────────────────────────────────────┐  │
│  │              Controllers                         │  │
│  │  - indexController (Admin & Public)             │  │
│  │  - userController                               │  │
│  │  - serviceProviderController                    │  │
│  └──────────────────────────────────────────────────┘  │
│                         ↓                               │
│  ┌──────────────────────────────────────────────────┐  │
│  │              Utilities                           │  │
│  │  - otpUtils (Email & OTP)                       │  │
│  │  - CloudConfig (Cloudinary for images)          │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                         ↕ MongoDB Driver
┌─────────────────────────────────────────────────────────┐
│                     DATA TIER                           │
│                  (MongoDB Database)                     │
│                                                         │
│  Database: HomeAssist                                   │
│                                                         │
│  Collections:                                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐            │
│  │  admin   │  │  users   │  │ service  │            │
│  │          │  │          │  │ providers│            │
│  └──────────┘  └──────────┘  └──────────┘            │
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐            │
│  │category  │  │subcategory│ │ bookings │            │
│  └──────────┘  └──────────┘  └──────────┘            │
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐            │
│  │  states  │  │  city    │  │ feedback │            │
│  └──────────┘  └──────────┘  └──────────┘            │
└─────────────────────────────────────────────────────────┘
```

---

## 🔄 Request Flow Example: User Books a Service

### **Step-by-Step Flow:**

```
1. USER ACTION (Frontend)
   ↓
   User clicks "Book Service" button
   ↓
   React component calls API via Axios
   
2. HTTP REQUEST
   ↓
   POST http://localhost:5000/user-booking
   Headers: { Authorization: "Bearer JWT_TOKEN" }
   Body: { providerId, date, time, address }
   
3. BACKEND RECEIVES REQUEST (app.js)
   ↓
   Express router matches route: /user-booking
   ↓
   
4. MIDDLEWARE EXECUTION
   ↓
   userAuthMiddleware runs first
   ↓
   Verifies JWT token
   ↓
   Extracts user ID from token
   ↓
   Attaches user info to request object
   
5. CONTROLLER EXECUTION
   ↓
   userController.Booking() function runs
   ↓
   Validates booking data
   ↓
   Checks provider availability
   ↓
   
6. DATABASE OPERATION
   ↓
   Connects to MongoDB
   ↓
   Inserts booking document into "bookings" collection
   ↓
   Updates provider's booking count
   
7. RESPONSE SENT
   ↓
   Backend sends JSON response
   { error: false, message: "Booking successful" }
   
8. FRONTEND RECEIVES RESPONSE
   ↓
   Axios promise resolves
   ↓
   React component updates state
   ↓
   Shows success toast notification
   ↓
   Redirects to "My Orders" page
```

---

## 🔐 Authentication System

### **JWT (JSON Web Token) Based Authentication**

#### **Login Flow:**

```
1. User enters email & password
   ↓
2. Backend verifies credentials in database
   ↓
3. If valid: Generate JWT token
   
   Token Payload:
   {
     id: user._id,
     email: user.email,
     fullName: user.fullName
   }
   
   Secret Key: "12345@abcd12"
   Expiry: 24 hours
   ↓
4. Send token to frontend
   ↓
5. Frontend stores token in cookie
   ↓
6. For subsequent requests:
   - Frontend sends token in Authorization header
   - Backend middleware verifies token
   - If valid: Allow access
   - If invalid: Return 401 Unauthorized
```

#### **Middleware Authentication:**

```javascript
// Example: adminAuthMiddleware
const jwt = require('jsonwebtoken');

function adminAuthMiddleware(req, res, next) {
  // 1. Get token from cookie or header
  const token = req.cookies.adminAuthToken;
  
  // 2. Verify token
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // Attach user info to request
    next(); // Allow request to proceed
  } catch (error) {
    res.status(401).json({ error: true, message: "Unauthorized" });
  }
}
```

---

## 📊 Database Schema

### **Key Collections:**

#### 1. **admin**
```javascript
{
  _id: ObjectId,
  fullName: String,
  email: String,
  password: String, // Plain text (should be hashed in production)
  mobile: String,
  userRole: String,
  address: String,
  otp: String // For password reset
}
```

#### 2. **users**
```javascript
{
  _id: ObjectId,
  fullName: String,
  email: String,
  password: String,
  mobile: String,
  stateId: ObjectId, // Reference to states collection
  cityId: ObjectId,  // Reference to city collection
  pincode: String,
  address: String,
  photo: String, // Cloudinary URL
  otp: String
}
```

#### 3. **serviceproviders**
```javascript
{
  _id: ObjectId,
  fullName: String,
  email: String,
  password: String,
  mobile: String,
  stateId: ObjectId,
  cityId: ObjectId,
  categoryId: ObjectId,
  subCategoryId: ObjectId,
  startTime: String,
  endTime: String,
  experience: String,
  photo: String,
  document: String, // ID proof
  status: String, // "pending", "active", "rejected"
  otp: String
}
```

#### 4. **bookings**
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  providerId: ObjectId,
  serviceDate: Date,
  timeSlot: String,
  address: String,
  status: String, // "confirmed", "completed", "cancelled"
  amount: Number,
  createdAt: Date
}
```

#### 5. **category**
```javascript
{
  _id: ObjectId,
  categoryName: String,
  categoryImage: String, // Cloudinary URL
  categoryDescription: String,
  photo: String
}
```

#### 6. **subcategory**
```javascript
{
  _id: ObjectId,
  subcategoryName: String,
  subcategoryImage: String,
  subcategoryDescription: String,
  categoryId: ObjectId, // Reference to category
  photo: String
}
```

---

## 🔄 Data Flow Patterns

### **1. Master-Detail Relationship**

**States → Cities:**
```javascript
// When user selects a state
const stateId = selectedState._id;

// Fetch cities for that state
const cities = await db.collection("city").find({ 
  stateId: ObjectId(stateId) 
}).toArray();
```

**Categories → Subcategories:**
```javascript
// When user selects a category
const categoryId = selectedCategory._id;

// Fetch subcategories for that category
const subcategories = await db.collection("subcategory").find({ 
  categoryId: ObjectId(categoryId) 
}).toArray();
```

### **2. Aggregation for Provider Listings**

```javascript
// Get providers with their category and subcategory info
const providers = await db.collection("serviceproviders").aggregate([
  {
    $lookup: {
      from: "category",
      localField: "categoryId",
      foreignField: "_id",
      as: "categoryInfo"
    }
  },
  {
    $lookup: {
      from: "subcategory",
      localField: "subCategoryId",
      foreignField: "_id",
      as: "subCategoryInfo"
    }
  },
  {
    $match: { status: "active" }
  }
]).toArray();
```

---

## 🖼️ Image Upload System (Cloudinary)

### **How Image Upload Works:**

```
1. User selects image file
   ↓
2. Frontend sends file via FormData
   ↓
3. Backend receives file (express-fileupload middleware)
   ↓
4. File temporarily stored in /tmp/
   ↓
5. Cloudinary.uploader.upload() uploads to cloud
   ↓
6. Cloudinary returns secure URL
   ↓
7. URL stored in MongoDB
   ↓
8. Frontend displays image from Cloudinary URL
```

**Configuration:**
```javascript
// api/utils/CloudConfig.js
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET
});
```

---

## 🚀 Deployment Architecture

### **Current Setup (Development):**
```
Frontend: http://localhost:5173 (Vite Dev Server)
Backend:  http://localhost:5000 (Node.js Express)
Database: mongodb://localhost:27017 (Local MongoDB)
```

### **Production Setup (Vercel):**
```
Frontend: https://door-step-service-client.vercel.app
Backend:  https://door-step-service-api.vercel.app
Database: MongoDB Atlas (Cloud)
```

---

## 📦 Technology Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React.js 18 | UI Components |
| | Vite | Build tool & dev server |
| | React Router DOM | Client-side routing |
| | Axios | HTTP requests |
| | React Hook Form | Form validation |
| | React Toastify | Notifications |
| | React Bootstrap | UI components |
| **Backend** | Node.js | Runtime environment |
| | Express.js | Web framework |
| | JWT | Authentication |
| | Nodemailer | Email sending |
| | express-fileupload | File uploads |
| | CORS | Cross-origin requests |
| **Database** | MongoDB | NoSQL database |
| | MongoDB Driver | Database connection |
| **Cloud Services** | Cloudinary | Image storage |
| | Vercel | Hosting (production) |

---

## 🔒 Security Features

1. **JWT Authentication** - Token-based auth with 24h expiry
2. **Role-Based Access Control** - Separate middlewares for admin/user/provider
3. **OTP Verification** - 6-digit OTP for password reset
4. **CORS Protection** - Restricted origins
5. **Input Validation** - React Hook Form validation
6. **Secure Password Reset** - OTP stored temporarily in database

---

## 🎯 Key Design Patterns

1. **MVC Pattern** - Model (MongoDB), View (React), Controller (Express)
2. **Middleware Pattern** - Authentication, file upload, CORS
3. **Repository Pattern** - Database operations in controllers
4. **Factory Pattern** - JWT token generation
5. **Observer Pattern** - React state management

---

This architecture provides a scalable, maintainable, and secure foundation for the DoorStepService application! 🚀
