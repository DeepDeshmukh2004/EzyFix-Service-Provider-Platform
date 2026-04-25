# MongoDB Atlas Setup - Quick Checklist ✅

Print this or keep it open while you follow the steps!

---

## Before You Start
- [ ] Open web browser
- [ ] Have notepad ready to save password
- [ ] Stable internet connection

---

## Step 1: Create Account (2 minutes)
- [ ] Go to: https://www.mongodb.com/cloud/atlas/register
- [ ] Sign up (Google/GitHub/Email)
- [ ] Verify email if needed
- [ ] See MongoDB Atlas dashboard

**✅ CHECKPOINT**: You're logged into Atlas dashboard

---

## Step 2: Create Free Cluster (5 minutes)
- [ ] Click "Create" or "Build a Database"
- [ ] Choose "Shared" (FREE) option
- [ ] Select cloud provider (AWS recommended)
- [ ] Select region (closest to you)
- [ ] Name cluster (or leave as Cluster0)
- [ ] Click "Create Cluster"
- [ ] Wait 3-5 minutes for cluster to be created

**✅ CHECKPOINT**: See "Security Quickstart" popup OR cluster shows "Active"

---

## Step 3: Create Database User (1 minute)
- [ ] In "Security Quickstart" popup
- [ ] Username: Type `doorstepuser`
- [ ] Password: Click "Autogenerate Secure Password"
- [ ] **COPY AND SAVE THE PASSWORD** ⚠️ IMPORTANT!
- [ ] Click "Create User"

**✅ CHECKPOINT**: See checkmark next to "Create a database user"

**⚠️ CRITICAL**: Did you save the password? You'll need it!

---

## Step 4: Whitelist IP (1 minute)
- [ ] In "Where would you like to connect from?" section
- [ ] Click "Allow Access from Anywhere" OR
- [ ] Add IP: `0.0.0.0/0`
- [ ] Click "Finish and Close"

**✅ CHECKPOINT**: Back at dashboard, cluster shows "Active"

---

## Step 5: Get Connection String (1 minute)
- [ ] Click "Connect" button on your cluster
- [ ] Click "Connect your application"
- [ ] Driver: Select "Node.js"
- [ ] Version: Select "4.1 or later"
- [ ] Click "Copy" to copy the connection string
- [ ] **PASTE IT IN CHAT** 📋

**✅ CHECKPOINT**: Connection string copied and pasted in chat

---

## Step 6: Share With Me
- [ ] Paste connection string in chat
- [ ] Paste your password in chat
- [ ] Wait for me to update .env file
- [ ] Wait for me to restart backend

**✅ CHECKPOINT**: I confirm backend is connected!

---

## Step 7: Success! 🎉
- [ ] Backend shows "Connected to MongoDB"
- [ ] Frontend works at http://localhost:5173
- [ ] You can start using the app!

---

## What to Share With Me

Copy this template and fill it in:

```
My MongoDB Connection String:
mongodb+srv://doorstepuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority

My Password:
[paste your password here]
```

---

## Estimated Total Time: 10-15 minutes

---

## Need Help?

If you get stuck at any step:
1. Tell me which step number you're on
2. Describe what you see on screen
3. I'll guide you through it!

---

**Ready? Start with Step 1!** 🚀
