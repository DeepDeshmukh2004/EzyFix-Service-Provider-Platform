# Quick Start Guide - DoorStepService

## Current Status ✅

✅ **Frontend is running**: http://localhost:5173  
❌ **Backend needs MongoDB**: MongoDB is not running

## Fix MongoDB Connection

You have **2 options**:

### Option 1: Use MongoDB Atlas (Cloud - Recommended for Quick Start)

This is the fastest way to get started without installing anything:

1. **Sign up for MongoDB Atlas** (Free): https://www.mongodb.com/cloud/atlas/register

2. **Create a Free Cluster**:
   - Click "Build a Database"
   - Choose "Free" tier (M0)
   - Select a cloud provider and region
   - Click "Create Cluster"

3. **Create Database User**:
   - Go to "Database Access"
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Username: `admin` (or your choice)
   - Password: Create a strong password
   - Click "Add User"

4. **Whitelist Your IP**:
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

5. **Get Connection String**:
   - Go to "Database" → Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string (looks like):
     ```
     mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```

6. **Update Backend .env file**:
   - Open `DoorStepService/api/.env`
   - Replace the `ATLASDB_URL` line with your connection string
   - Replace `<password>` with your actual password
   - Add database name: `/HomeAssist` before the `?`
   
   Example:
   ```
   ATLASDB_URL=mongodb+srv://admin:YourPassword123@cluster0.xxxxx.mongodb.net/HomeAssist?retryWrites=true&w=majority
   ```

7. **Restart Backend** (I'll do this for you after you update the .env)

---

### Option 2: Install MongoDB Locally

If you prefer to run MongoDB on your computer:

#### Windows:
1. Download MongoDB Community Server: https://www.mongodb.com/try/download/community
2. Run the installer (choose "Complete" installation)
3. Install as a Windows Service (check the box during installation)
4. MongoDB will start automatically

#### Mac:
```bash
# Install using Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community
```

#### Linux (Ubuntu/Debian):
```bash
# Import MongoDB public key
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Add MongoDB repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Install MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

After installation, the backend should connect automatically!

---

## What's Running Now

### ✅ Frontend (React + Vite)
- **URL**: http://localhost:5173
- **Status**: Running successfully
- **Terminal**: Process ID 3

### ⏳ Backend (Node.js + Express)
- **URL**: http://localhost:5000
- **Status**: Waiting for MongoDB connection
- **Terminal**: Process ID 2
- **Issue**: MongoDB not running

---

## Next Steps

1. **Choose MongoDB option** (Atlas or Local)
2. **If using Atlas**: Update `DoorStepService/api/.env` with your connection string
3. **Let me know** when ready, and I'll restart the backend for you
4. **Access the app** at http://localhost:5173

---

## Testing the Application

Once both servers are running:

1. **Open Browser**: http://localhost:5173

2. **Register as User**:
   - Click "Register" or go to http://localhost:5173/user/registeruser
   - Fill in the form and create an account

3. **Register as Service Provider**:
   - Go to http://localhost:5173/serviceprovider
   - Complete registration form
   - Note: Needs admin approval to become active

4. **Admin Access**:
   - Go to http://localhost:5173/admin-login
   - You'll need to create an admin account first (see below)

---

## Creating First Admin Account

After MongoDB is connected, you can create an admin account:

**Method 1: Using MongoDB Compass or Atlas UI**
1. Connect to your database
2. Create a document in the `admin` collection:
```json
{
  "fullName": "Admin User",
  "email": "admin@example.com",
  "password": "admin123",
  "mobile": "1234567890",
  "userRole": "admin",
  "address": "Admin Address",
  "otp": ""
}
```

**Method 2: Using API (after backend is running)**
- Use Postman or curl to POST to: http://localhost:5000/admin-registration
- Body (JSON):
```json
{
  "fullName": "Admin User",
  "email": "admin@example.com",
  "password": "admin123",
  "mobile": "1234567890",
  "userRole": "admin",
  "address": "Admin Address"
}
```

---

## Troubleshooting

### Frontend loads but shows errors
- Check if backend is running: http://localhost:5000
- Check browser console for errors

### Backend won't start
- Ensure MongoDB is running
- Check `api/.env` connection string
- Look at terminal output for specific errors

### Can't login
- Ensure you've created user/admin accounts
- Check MongoDB has the data
- Verify credentials

---

## Need Help?

Let me know:
1. Which MongoDB option you chose (Atlas or Local)
2. If you need help updating the .env file
3. Any errors you see in the browser or terminal

I'm here to help! 🚀
