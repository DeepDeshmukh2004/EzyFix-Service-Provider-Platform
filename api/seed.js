const { MongoClient, ObjectId } = require("mongodb");
require('dotenv').config();

const dbURI = process.env.ATLASDB_URL;

async function seedDatabase() {
    const client = new MongoClient(dbURI);

    try {
        await client.connect();
        console.log("✅ Connected to MongoDB Atlas");

        const db = client.db("HomeAssist");

        // ─── 1. ADMIN ───────────────────────────────────────────────
        const existingAdmin = await db.collection("admin").findOne({ email: "admin@doorstep.com" });
        if (!existingAdmin) {
            await db.collection("admin").insertOne({
                fullName: "Super Admin",
                email: "admin@doorstep.com",
                password: "admin123",
                mobile: "9876543210",
                userRole: "admin",
                address: "Admin Office, India",
                otp: ""
            });
            console.log("✅ Admin created  →  admin@doorstep.com  /  admin123");
        } else {
            console.log("⚠️  Admin already exists – skipped");
        }

        // ─── 2. STATES ──────────────────────────────────────────────
        const stateNames = [
            "Punjab", "Haryana", "Maharashtra", "Uttar Pradesh",
            "Delhi", "Karnataka", "Tamil Nadu", "West Bengal",
            "Rajasthan", "Gujarat"
        ];

        const stateIds = {};
        for (const name of stateNames) {
            let s = await db.collection("state").findOne({ stateName: name });
            if (!s) {
                const r = await db.collection("state").insertOne({ stateName: name });
                stateIds[name] = r.insertedId;
                console.log(`✅ State added: ${name}`);
            } else {
                stateIds[name] = s._id;
                console.log(`⚠️  State exists: ${name}`);
            }
        }

        // ─── 3. CITIES ──────────────────────────────────────────────
        const citiesData = [
            { cityName: "Ludhiana",   pincode: "141001", state: "Punjab" },
            { cityName: "Amritsar",   pincode: "143001", state: "Punjab" },
            { cityName: "Chandigarh", pincode: "160001", state: "Punjab" },
            { cityName: "Gurugram",   pincode: "122001", state: "Haryana" },
            { cityName: "Faridabad",  pincode: "121001", state: "Haryana" },
            { cityName: "Mumbai",     pincode: "400001", state: "Maharashtra" },
            { cityName: "Pune",       pincode: "411001", state: "Maharashtra" },
            { cityName: "Nagpur",     pincode: "440001", state: "Maharashtra" },
            { cityName: "Lucknow",    pincode: "226001", state: "Uttar Pradesh" },
            { cityName: "Kanpur",     pincode: "208001", state: "Uttar Pradesh" },
            { cityName: "Noida",      pincode: "201301", state: "Uttar Pradesh" },
            { cityName: "New Delhi",  pincode: "110001", state: "Delhi" },
            { cityName: "Bangalore",  pincode: "560001", state: "Karnataka" },
            { cityName: "Mysore",     pincode: "570001", state: "Karnataka" },
            { cityName: "Chennai",    pincode: "600001", state: "Tamil Nadu" },
            { cityName: "Coimbatore", pincode: "641001", state: "Tamil Nadu" },
            { cityName: "Kolkata",    pincode: "700001", state: "West Bengal" },
            { cityName: "Jaipur",     pincode: "302001", state: "Rajasthan" },
            { cityName: "Ahmedabad",  pincode: "380001", state: "Gujarat" },
            { cityName: "Surat",      pincode: "395001", state: "Gujarat" },
        ];

        const cityIds = {};
        for (const c of citiesData) {
            let existing = await db.collection("city").findOne({ cityName: c.cityName });
            if (!existing) {
                const r = await db.collection("city").insertOne({
                    cityName: c.cityName,
                    pincode: c.pincode,
                    stateId: stateIds[c.state]
                });
                cityIds[c.cityName] = r.insertedId;
                console.log(`✅ City added: ${c.cityName}`);
            } else {
                cityIds[c.cityName] = existing._id;
                console.log(`⚠️  City exists: ${c.cityName}`);
            }
        }

        // ─── 4. CATEGORIES ──────────────────────────────────────────
        const categoriesData = [
            { categoryName: "Plumbing",          description: "Professional plumbing services",    fullDescription: "We provide expert plumbing services including pipe repair, installation, and maintenance." },
            { categoryName: "Electrical",         description: "Expert electrical services",        fullDescription: "Certified electricians for all your electrical needs including wiring, repairs, and installations." },
            { categoryName: "Cleaning",           description: "Home and office cleaning",          fullDescription: "Professional cleaning services for homes and offices including deep cleaning and regular maintenance." },
            { categoryName: "Appliance Repair",   description: "Repair all home appliances",        fullDescription: "Expert technicians to repair all types of home appliances including AC, washing machine, refrigerator." },
            { categoryName: "Carpentry",          description: "Furniture and woodwork services",   fullDescription: "Skilled carpenters for furniture repair, installation, and custom woodwork." },
            { categoryName: "Painting",           description: "Interior and exterior painting",    fullDescription: "Professional painters for interior and exterior painting with quality materials." },
        ];

        const categoryIds = {};
        for (const cat of categoriesData) {
            let existing = await db.collection("category").findOne({ categoryName: cat.categoryName });
            if (!existing) {
                const r = await db.collection("category").insertOne({ ...cat, photo: "" });
                categoryIds[cat.categoryName] = r.insertedId;
                console.log(`✅ Category added: ${cat.categoryName}`);
            } else {
                categoryIds[cat.categoryName] = existing._id;
                console.log(`⚠️  Category exists: ${cat.categoryName}`);
            }
        }

        // ─── 5. SUBCATEGORIES ───────────────────────────────────────
        const subcategoriesData = [
            // Plumbing
            { subCategoryName: "Pipe Repair",          subCategoryDescription: "Fix leaking and broken pipes",       fulldescription: "Expert pipe repair services for all types of pipes.",          category: "Plumbing" },
            { subCategoryName: "Tap Installation",     subCategoryDescription: "Install new taps and faucets",       fulldescription: "Professional tap and faucet installation services.",           category: "Plumbing" },
            { subCategoryName: "Drain Unclogging",     subCategoryDescription: "Unclog blocked drains",              fulldescription: "Fast and effective drain unclogging services.",                category: "Plumbing" },
            { subCategoryName: "Water Heater Repair",  subCategoryDescription: "Repair water heaters and geysers",   fulldescription: "Expert water heater repair and installation services.",        category: "Plumbing" },
            // Electrical
            { subCategoryName: "Wiring Services",      subCategoryDescription: "Electrical wiring and rewiring",     fulldescription: "Safe and certified electrical wiring services.",               category: "Electrical" },
            { subCategoryName: "Fixture Installation", subCategoryDescription: "Install lights and fixtures",        fulldescription: "Professional installation of all types of electrical fixtures.", category: "Electrical" },
            { subCategoryName: "Electrical Repair",    subCategoryDescription: "Repair electrical faults",           fulldescription: "Quick and safe electrical fault diagnosis and repair.",         category: "Electrical" },
            // Cleaning
            { subCategoryName: "Home Cleaning",        subCategoryDescription: "Complete home cleaning service",     fulldescription: "Thorough home cleaning including all rooms and surfaces.",      category: "Cleaning" },
            { subCategoryName: "Kitchen Cleaning",     subCategoryDescription: "Deep kitchen cleaning",              fulldescription: "Deep cleaning of kitchen including appliances and surfaces.",   category: "Cleaning" },
            { subCategoryName: "Bathroom Cleaning",    subCategoryDescription: "Deep bathroom cleaning",             fulldescription: "Thorough bathroom cleaning and sanitization.",                  category: "Cleaning" },
            { subCategoryName: "Carpet Cleaning",      subCategoryDescription: "Professional carpet cleaning",       fulldescription: "Deep carpet cleaning using professional equipment.",            category: "Cleaning" },
            // Appliance Repair
            { subCategoryName: "AC Repair",            subCategoryDescription: "Air conditioner repair and service", fulldescription: "Expert AC repair, servicing, and installation.",               category: "Appliance Repair" },
            { subCategoryName: "Washing Machine",      subCategoryDescription: "Washing machine repair",             fulldescription: "Repair all brands of washing machines.",                       category: "Appliance Repair" },
            { subCategoryName: "Refrigerator Repair",  subCategoryDescription: "Fridge repair and service",          fulldescription: "Expert refrigerator repair and maintenance.",                   category: "Appliance Repair" },
            // Carpentry
            { subCategoryName: "Furniture Repair",     subCategoryDescription: "Repair damaged furniture",           fulldescription: "Expert furniture repair and restoration services.",             category: "Carpentry" },
            { subCategoryName: "Door & Window Fix",    subCategoryDescription: "Fix doors and windows",              fulldescription: "Repair and installation of doors and windows.",                 category: "Carpentry" },
            // Painting
            { subCategoryName: "Interior Painting",    subCategoryDescription: "Paint interior walls and ceilings",  fulldescription: "Professional interior painting with quality paints.",           category: "Painting" },
            { subCategoryName: "Exterior Painting",    subCategoryDescription: "Paint exterior walls",               fulldescription: "Durable exterior painting to protect and beautify your home.",  category: "Painting" },
        ];

        const subcategoryIds = {};
        for (const sub of subcategoriesData) {
            let existing = await db.collection("subcategory").findOne({ subCategoryName: sub.subCategoryName });
            if (!existing) {
                const r = await db.collection("subcategory").insertOne({
                    subCategoryName: sub.subCategoryName,
                    subCategoryDescription: sub.subCategoryDescription,
                    fulldescription: sub.fulldescription,
                    category: categoryIds[sub.category],
                    photo: ""
                });
                subcategoryIds[sub.subCategoryName] = r.insertedId;
                console.log(`✅ SubCategory added: ${sub.subCategoryName}`);
            } else {
                subcategoryIds[sub.subCategoryName] = existing._id;
                console.log(`⚠️  SubCategory exists: ${sub.subCategoryName}`);
            }
        }

        // ─── 6. SAMPLE SERVICE PROVIDER ─────────────────────────────
        const existingProvider = await db.collection("ServiceProvider").findOne({ email: "provider@doorstep.com" });
        if (!existingProvider) {
            await db.collection("ServiceProvider").insertOne({
                fullName: "Rajesh Kumar",
                email: "provider@doorstep.com",
                password: "provider123",
                mobile: "9876543211",
                stateId: stateIds["Punjab"],
                cityId: cityIds["Ludhiana"],
                categoryId: categoryIds["Plumbing"],
                subCategoryId: subcategoryIds["Pipe Repair"],
                startTime: "09:00:00",
                endTime: "18:00:00",
                address: "123 Main Street, Ludhiana",
                price: "500",
                status: "active",
                photo: "",
                otp: "0000"
            });
            console.log("✅ Sample Provider created  →  provider@doorstep.com  /  provider123");
        } else {
            console.log("⚠️  Sample provider already exists – skipped");
        }

        // ─── 7. SAMPLE USER ─────────────────────────────────────────
        const existingUser = await db.collection("user").findOne({ email: "user@doorstep.com" });
        if (!existingUser) {
            await db.collection("user").insertOne({
                fullName: "Test User",
                email: "user@doorstep.com",
                password: "user123",
                mobile: "9876543212",
                stateId: stateIds["Punjab"],
                cityId: cityIds["Ludhiana"],
                pincode: "141001",
                address: "456 Test Street, Ludhiana",
                photo: "",
                otp: "0000"
            });
            console.log("✅ Sample User created  →  user@doorstep.com  /  user123");
        } else {
            console.log("⚠️  Sample user already exists – skipped");
        }

        // ─── SUMMARY ────────────────────────────────────────────────
        console.log("\n========================================");
        console.log("✅  DATABASE SEEDED SUCCESSFULLY!");
        console.log("========================================");
        console.log("\n🔑 LOGIN CREDENTIALS:");
        console.log("─────────────────────────────────────");
        console.log("ADMIN");
        console.log("  URL      : http://localhost:5173/admin-login");
        console.log("  Email    : admin@doorstep.com");
        console.log("  Password : admin123");
        console.log("─────────────────────────────────────");
        console.log("SERVICE PROVIDER");
        console.log("  URL      : http://localhost:5173/serviceprovider/login");
        console.log("  Email    : provider@doorstep.com");
        console.log("  Password : provider123");
        console.log("─────────────────────────────────────");
        console.log("USER");
        console.log("  URL      : http://localhost:5173/user-login");
        console.log("  Email    : user@doorstep.com");
        console.log("  Password : user123");
        console.log("========================================\n");

    } catch (error) {
        console.error("❌ Error:", error.message);
    } finally {
        await client.close();
    }
}

seedDatabase();
