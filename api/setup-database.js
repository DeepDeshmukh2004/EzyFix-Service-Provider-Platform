const { MongoClient } = require("mongodb");
require('dotenv').config();

const dbURI = process.env.ATLASDB_URL;

async function setupDatabase() {
    const client = new MongoClient(dbURI);
    
    try {
        await client.connect();
        console.log("✅ Connected to MongoDB");
        
        const db = client.db("HomeAssist");
        console.log("✅ Using database: HomeAssist\n");
        
        // 1. Create Admin User
        console.log("📝 Creating admin user...");
        await db.collection("admin").insertOne({
            fullName: "Super Admin",
            email: "admin@homeassist.com",
            password: "admin123",
            mobile: "9876543210",
            userRole: "admin",
            address: "Admin Office",
            otp: ""
        });
        console.log("✅ Admin user created");
        
        // 2. Create States
        console.log("\n📝 Creating states...");
        const statesResult = await db.collection("states").insertMany([
            { stateName: "Punjab" },
            { stateName: "Maharashtra" },
            { stateName: "Delhi" },
            { stateName: "Karnataka" },
            { stateName: "Tamil Nadu" }
        ]);
        console.log("✅ 5 States created");
        
        // 3. Get state IDs
        const punjabState = await db.collection("states").findOne({ stateName: "Punjab" });
        const maharashtraState = await db.collection("states").findOne({ stateName: "Maharashtra" });
        const delhiState = await db.collection("states").findOne({ stateName: "Delhi" });
        
        // 4. Create Cities
        console.log("\n📝 Creating cities...");
        await db.collection("city").insertMany([
            { cityName: "Ludhiana", pincode: "141001", stateId: punjabState._id },
            { cityName: "Amritsar", pincode: "143001", stateId: punjabState._id },
            { cityName: "Chandigarh", pincode: "160001", stateId: punjabState._id },
            { cityName: "Mumbai", pincode: "400001", stateId: maharashtraState._id },
            { cityName: "Pune", pincode: "411001", stateId: maharashtraState._id },
            { cityName: "New Delhi", pincode: "110001", stateId: delhiState._id }
        ]);
        console.log("✅ 6 Cities created");
        
        // 5. Create Categories
        console.log("\n📝 Creating categories...");
        await db.collection("category").insertMany([
            { 
                categoryName: "Plumbing",
                categoryImage: "https://via.placeholder.com/300x200?text=Plumbing",
                categoryDescription: "Professional plumbing services"
            },
            { 
                categoryName: "Electrical",
                categoryImage: "https://via.placeholder.com/300x200?text=Electrical",
                categoryDescription: "Expert electrical services"
            },
            { 
                categoryName: "Cleaning",
                categoryImage: "https://via.placeholder.com/300x200?text=Cleaning",
                categoryDescription: "Home and office cleaning"
            },
            { 
                categoryName: "Carpentry",
                categoryImage: "https://via.placeholder.com/300x200?text=Carpentry",
                categoryDescription: "Furniture and woodwork services"
            }
        ]);
        console.log("✅ 4 Categories created");
        
        // 6. Get category IDs
        const plumbingCat = await db.collection("category").findOne({ categoryName: "Plumbing" });
        const electricalCat = await db.collection("category").findOne({ categoryName: "Electrical" });
        const cleaningCat = await db.collection("category").findOne({ categoryName: "Cleaning" });
        
        // 7. Create Subcategories
        console.log("\n📝 Creating subcategories...");
        await db.collection("subcategory").insertMany([
            { 
                subcategoryName: "Pipe Repair",
                subcategoryImage: "https://via.placeholder.com/300x200?text=Pipe+Repair",
                subcategoryDescription: "Fix leaking and broken pipes",
                categoryId: plumbingCat._id
            },
            { 
                subcategoryName: "Tap Installation",
                subcategoryImage: "https://via.placeholder.com/300x200?text=Tap+Installation",
                subcategoryDescription: "Install new taps and faucets",
                categoryId: plumbingCat._id
            },
            { 
                subcategoryName: "Wiring",
                subcategoryImage: "https://via.placeholder.com/300x200?text=Wiring",
                subcategoryDescription: "Electrical wiring services",
                categoryId: electricalCat._id
            },
            { 
                subcategoryName: "House Cleaning",
                subcategoryImage: "https://via.placeholder.com/300x200?text=House+Cleaning",
                subcategoryDescription: "Complete house cleaning",
                categoryId: cleaningCat._id
            }
        ]);
        console.log("✅ 4 Subcategories created");
        
        // 8. Create empty collections
        console.log("\n📝 Creating empty collections...");
        await db.createCollection("serviceproviders");
        await db.createCollection("users");
        await db.createCollection("bookings");
        await db.createCollection("feedback");
        console.log("✅ Empty collections created");
        
        // Summary
        console.log("\n" + "=".repeat(50));
        console.log("✅ DATABASE SETUP COMPLETE!");
        console.log("=".repeat(50));
        console.log("\n📊 Summary:");
        console.log("- Admin users:", await db.collection("admin").countDocuments());
        console.log("- States:", await db.collection("states").countDocuments());
        console.log("- Cities:", await db.collection("city").countDocuments());
        console.log("- Categories:", await db.collection("category").countDocuments());
        console.log("- Subcategories:", await db.collection("subcategory").countDocuments());
        
        console.log("\n🔑 Admin Login Credentials:");
        console.log("Email: admin@homeassist.com");
        console.log("Password: admin123");
        console.log("\n🚀 Go to: http://localhost:5173/admin-login");
        
        await client.close();
    } catch (error) {
        console.error("❌ Error:", error.message);
    }
}

setupDatabase();
