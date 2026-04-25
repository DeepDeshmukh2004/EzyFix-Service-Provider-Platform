# MongoDB Atlas Setup Guide (Step-by-Step)

## Step 1: Create Account

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with:
   - Email address
   - OR Google account
   - OR GitHub account
3. Complete the registration

## Step 2: Create a Free Cluster

1. After login, click **"Create"** or **"Build a Database"**
2. Choose **"M0 FREE"** tier (Forever free!)
3. Select:
   - **Cloud Provider**: AWS (or any)
   - **Region**: Choose closest to you
   - **Cluster Name**: Leave as default or name it "DoorStepCluster"
4. Click **"Create Cluster"** (takes 3-5 minutes)

## Step 3: Create Database User

1. On the left sidebar, click **"Database Access"**
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication method
4. Enter:
   - **Username**: `doorstepuser` (or your choice)
   - **Password**: Click "Autogenerate Secure Password" OR create your own
   - **IMPORTANT**: Copy and save this password somewhere safe!
5. Under "Database User Privileges", select **"Read and write to any database"**
6. Click **"Add User"**

## Step 4: Whitelist Your IP Address

1. On the left sidebar, click **"Network Access"**
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development)
   - This adds `0.0.0.0/0` to the IP Access List
4. Click **"Confirm"**
5. Wait for status to change to "Active" (may take 1-2 minutes)

## Step 5: Get Your Connection String

1. Go back to **"Database"** (left sidebar)
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. Select:
   - **Driver**: Node.js
   - **Version**: 4.1 or later
5. Copy the connection string (looks like this):
   ```
   mongodb+srv://doorstepuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

## Step 6: Prepare Your Connection String

Your connection string needs to be modified:

**Original:**
```
mongodb+srv://doorstepuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**Modified (what you need):**
```
mongodb+srv://doorstepuser:YOUR_ACTUAL_PASSWORD@cluster0.xxxxx.mongodb.net/HomeAssist?retryWrites=true&w=majority
```

**Changes:**
1. Replace `<password>` with your actual password (from Step 3)
2. Add `/HomeAssist` before the `?` (this is your database name)

**Example:**
If your password is `MyPass123`, your final string would be:
```
mongodb+srv://doorstepuser:MyPass123@cluster0.abc123.mongodb.net/HomeAssist?retryWrites=true&w=majority
```

## Step 7: Update Your .env File

1. Open `DoorStepService/api/.env`
2. Find the line: `ATLASDB_URL=mongodb://localhost:27017/HomeAssist`
3. Replace it with your connection string from Step 6
4. Save the file

**Example .env file:**
```env
# MongoDB Connection String (MongoDB Atlas)
ATLASDB_URL=mongodb+srv://doorstepuser:MyPass123@cluster0.abc123.mongodb.net/HomeAssist?retryWrites=true&w=majority

# Email Configuration for OTP Verification
EMAIL_USER=milton202402100010@gmail.com
EMAIL_PASS=maeddfuiwzhsvxhl
EMAIL_SERVICE=gmail

# Server Port
PORT=5000
```

## Step 8: Restart Backend

After updating the .env file, let me know and I'll restart the backend server for you!

## Verification

Once the backend restarts, you should see:
```
Server is running on http://localhost:5000
Connected to MongoDB
```

## Troubleshooting

### Error: "Authentication failed"
- Check that you replaced `<password>` with your actual password
- Make sure there are no spaces in the connection string
- Password should NOT have special characters like `@`, `#`, `:` (if it does, URL encode them)

### Error: "IP not whitelisted"
- Go back to Network Access
- Make sure `0.0.0.0/0` is added and status is "Active"
- Wait 2-3 minutes for changes to propagate

### Error: "Could not connect to server"
- Check your internet connection
- Verify the cluster is running (green status in Atlas dashboard)

## Next Steps

After successful connection:
1. Your database `HomeAssist` will be created automatically
2. Collections will be created when you first insert data
3. You can view your data in Atlas dashboard under "Browse Collections"

---

**Ready to update your .env file? Copy your connection string and let me know!**
