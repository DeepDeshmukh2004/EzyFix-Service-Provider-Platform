const { MongoClient, ObjectId } = require("mongodb");
require('dotenv').config();

const dbURI = process.env.ATLASDB_URL;

async function createSampleProvider() {
    const client = new MongoClient(dbURI);
    
    try {
        await client.connect();
        console.log("✅ Connected to MongoDB");
        
        const db = client.db("HomeAssist");
        console.log("✅ Using database: HomeAssist\n");
        
        // Get existing data for references
        const punjabState = await db.collection("states").findOne({ stateName: "Punjab" });
        const ludhianaCity = await db.collection("city").findOne({ cityName: "Ludhiana" });
        const plumbingCategory = await db.collection("category").findOne({ categoryName: "Plumbing" });
        const pipeRepairSubcat = await db.collection("subcategory").findOne({ subcategoryName: "Pipe Repair" });
        
        if (!punjabState || !ludhianaCity || !plumbingCategory || !pipeRepairSubcat) {
            console.log("❌ Error: Required data not found. Please run setup-database.js first.");
            return;
        }
        
        console.log("📝 Creating sample service provider...\n");
        
        // Sample Service Provider Data
        const sampleProvider = {
            fullName: "Rajesh Kumar",
            email: "rajesh.plumber@gmail.com",
            password: "provider123", // In production, this should be hashed
            mobile: "9876543210",
            stateId: punjabState._id,
            cityId: ludhianaCity._id,
            pincode: "141001",
            categoryId: plumbingCategory._id,
            subCategoryId: pipeRepairSubcat._id,
            startTime: "09:00",
            endTime: "18:00",
            experience: "5 years",
            address: "123 Main Street, Ludhiana, Punjab",
            photo: "https://via.placeholder.com/300x300?text=Rajesh+Kumar",
            document: "https://via.placeholder.com/400x300?text=ID+Proof",
            status: "active", // Options: "pending", "active", "rejected"
            otp: "",
            createdAt: new Date()
        };
        
        // Insert the service provider
        const result = await db.collection("serviceproviders").insertOne(sampleProvider);
        
        console.log("✅ Service Provider Created Successfully!");
        console.log("\n📊 Provider Details:");
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        console.log("ID:", result.insertedId);
        console.log("Name:", sampleProvider.fullName);
        console.log("Email:", sampleProvider.email);
        console.log("Password:", sampleProvider.password);
        console.log("Mobile:", sampleProvider.mobile);
        console.log("State:", punjabState.stateName);
        console.log("City:", ludhianaCity.cityName);
        console.log("Category:", plumbingCategory.categoryName);
        console.log("SubCategory:", pipeRepairSubcat.subcategoryName);
        console.log("Working Hours:", sampleProvider.startTime + " - " + sampleProvider.endTime);
        console.log("Experience:", sampleProvider.experience);
        console.log("Status:", sampleProvider.status);
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        
        console.log("\n🔑 Login Credentials:");
        console.log("URL: http://localhost:5173/serviceprovider/login");
        console.log("Email:", sampleProvider.email);
        console.log("Password:", sampleProvider.password);
        
        await client.close();
    } catch (error) {
        console.error("❌ Error:", error.message);
    }
}

createSampleProvider();
