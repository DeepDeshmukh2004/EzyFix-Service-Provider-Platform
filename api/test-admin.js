const { MongoClient } = require("mongodb");
require('dotenv').config();

const dbURI = process.env.ATLASDB_URL;

async function testAdmin() {
    const client = new MongoClient(dbURI);
    
    try {
        await client.connect();
        console.log("✅ Connected to MongoDB");
        
        const db = client.db("HomeAssist");
        console.log("✅ Using database: HomeAssist");
        
        // Check if admin collection exists
        const collections = await db.listCollections().toArray();
        console.log("\n📊 Collections found:", collections.map(c => c.name));
        
        // Find admin user
        const admin = await db.collection("admin").findOne({ 
            email: "admin@homeassist.com" 
        });
        
        if (admin) {
            console.log("\n✅ Admin user found!");
            console.log("Email:", admin.email);
            console.log("Password:", admin.password);
            console.log("Full Name:", admin.fullName);
        } else {
            console.log("\n❌ Admin user NOT found!");
            console.log("Checking all admin users...");
            const allAdmins = await db.collection("admin").find().toArray();
            console.log("Total admins:", allAdmins.length);
            if (allAdmins.length > 0) {
                console.log("Admin users:", allAdmins);
            }
        }
        
        await client.close();
    } catch (error) {
        console.error("❌ Error:", error.message);
    }
}

testAdmin();
