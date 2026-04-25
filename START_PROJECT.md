# 🚀 How to Run DoorStepService Project

## Step 1: Update Configuration

### Edit `api/.env` file:
Replace these values with your actual credentials:

```env
ATLASDB_URL=mongodb+srv://your-username:your-password@cluster.mongodb.net/HomeAssist
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-char-app-password
```

---

## Step 2: Install Dependencies

Open **Terminal 1** (for Backend):
```bash
cd DoorStepService/api
npm install
```

Open **Terminal 2** (for Frontend):
```bash
cd DoorStepService/client
npm install
```

---

## Step 3: Start the Servers

### In Terminal 1 (Backend):
```bash
cd DoorStepService/api
npm run dev
```
✅ Backend runs on: http://localhost:5000

### In Terminal 2 (Frontend):
```bash
cd DoorStepService/client
npm run dev
```
✅ Frontend runs on: http://localhost:5173

---

## Step 4: Open in Browser

Go to: **http://localhost:5173**

---

## ✅ What You Should See:

**Terminal 1 (Backend):**
```
Server is running on http://localhost:5000
Connected to MongoDB
```

**Terminal 2 (Frontend):**
```
VITE ready in xxx ms
➜  Local:   http://localhost:5173/
```

---

## 🔧 Troubleshooting:

**"Cannot connect to MongoDB"**
- Check your ATLASDB_URL in .env
- Make sure MongoDB Atlas IP whitelist includes your IP (or use 0.0.0.0/0 for all)

**"OTP email not sending"**
- Use Gmail App Password (not regular password)
- Enable 2-Step Verification first

**"Port already in use"**
- Backend: Change PORT in .env
- Frontend: It will auto-suggest another port

---

## 📝 Quick Commands Reference:

| Action | Command |
|--------|---------|
| Install backend | `cd api && npm install` |
| Install frontend | `cd client && npm install` |
| Run backend | `cd api && npm run dev` |
| Run frontend | `cd client && npm run dev` |
| Stop server | Press `Ctrl + C` |

---

## 🎯 Ready to Go!

Both servers must be running simultaneously. Keep both terminal windows open while using the application.
