# MongoDB Local Installation Guide (Windows)

## Option 2: Install MongoDB Locally on Windows

### Step 1: Download MongoDB

1. Go to: https://www.mongodb.com/try/download/community
2. Select:
   - **Version**: Latest (7.0.x or 6.0.x)
   - **Platform**: Windows
   - **Package**: MSI
3. Click **"Download"**

### Step 2: Install MongoDB

1. Run the downloaded `.msi` file
2. Click **"Next"** on the welcome screen
3. Accept the license agreement
4. Choose **"Complete"** installation type
5. **IMPORTANT**: On "Service Configuration" screen:
   - ✅ Check **"Install MongoDB as a Service"**
   - ✅ Check **"Run service as Network Service user"**
   - Leave "Service Name" as `MongoDB`
   - Leave "Data Directory" as default
   - Leave "Log Directory" as default
6. **OPTIONAL**: Uncheck "Install MongoDB Compass" (we don't need it for now)
7. Click **"Next"** and then **"Install"**
8. Wait for installation to complete (may take 5-10 minutes)
9. Click **"Finish"**

### Step 3: Verify MongoDB is Running

#### Method 1: Check Windows Services
1. Press `Win + R`
2. Type `services.msc` and press Enter
3. Look for **"MongoDB Server"** in the list
4. Status should be **"Running"**
5. If not running, right-click and select **"Start"**

#### Method 2: Check from Command Line
1. Open Command Prompt (Win + R, type `cmd`)
2. Run:
   ```cmd
   sc query MongoDB
   ```
3. You should see `STATE: 4 RUNNING`

### Step 4: Verify Connection

1. Open Command Prompt
2. Navigate to MongoDB bin directory:
   ```cmd
   cd "C:\Program Files\MongoDB\Server\7.0\bin"
   ```
   (Adjust version number if different)

3. Run MongoDB shell:
   ```cmd
   mongosh
   ```

4. You should see:
   ```
   Current Mongosh Log ID: xxxxx
   Connecting to: mongodb://127.0.0.1:27017/
   Using MongoDB: 7.0.x
   ```

5. Type `exit` to close the shell

### Step 5: Your .env File is Already Configured!

Your `DoorStepService/api/.env` already has the correct local connection:
```env
ATLASDB_URL=mongodb://localhost:27017/HomeAssist
```

No changes needed! ✅

### Step 6: Restart Backend

Let me know when MongoDB is installed and running, and I'll restart the backend for you!

## Troubleshooting

### MongoDB Service Won't Start

**Solution 1: Start Manually**
1. Open Command Prompt as Administrator
2. Run:
   ```cmd
   net start MongoDB
   ```

**Solution 2: Check Data Directory**
1. Make sure the data directory exists:
   ```cmd
   C:\Program Files\MongoDB\Server\7.0\data
   ```
2. If not, create it:
   ```cmd
   mkdir "C:\Program Files\MongoDB\Server\7.0\data"
   ```

**Solution 3: Reinstall**
- Uninstall MongoDB
- Delete `C:\Program Files\MongoDB`
- Delete `C:\ProgramData\MongoDB`
- Reinstall following the steps above

### Port 27017 Already in Use

Check what's using the port:
```cmd
netstat -ano | findstr :27017
```

Kill the process:
```cmd
taskkill /PID <process_id> /F
```

### "mongosh" Command Not Found

Add MongoDB to PATH:
1. Press `Win + R`, type `sysdm.cpl`, press Enter
2. Go to "Advanced" tab → "Environment Variables"
3. Under "System variables", find "Path" → Click "Edit"
4. Click "New" and add:
   ```
   C:\Program Files\MongoDB\Server\7.0\bin
   ```
5. Click OK on all windows
6. Restart Command Prompt

## Using MongoDB Compass (Optional GUI)

If you want a visual interface:

1. Download MongoDB Compass: https://www.mongodb.com/try/download/compass
2. Install and open it
3. Connect to: `mongodb://localhost:27017`
4. You'll see your `HomeAssist` database after the backend creates it

## Verification

After MongoDB is running and backend restarts, you should see:
```
Server is running on http://localhost:5000
Connected to MongoDB
Database connected successfully.
```

## Next Steps

1. MongoDB will create the `HomeAssist` database automatically
2. Collections will be created when you first use the app
3. You can view data using MongoDB Compass or mongosh

---

**Let me know when MongoDB is installed and running!**
