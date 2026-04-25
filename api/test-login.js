const axios = require('axios');

async function testLogin() {
    try {
        const url = "http://localhost:5000/admin-login";
        const data = {
            email: "admin@homeassist.com",
            password: "admin123"
        };
        
        console.log("🔍 Testing login with:");
        console.log("URL:", url);
        console.log("Email:", data.email);
        console.log("Password:", data.password);
        console.log("\n⏳ Sending request...\n");
        
        const response = await axios.post(url, data);
        
        console.log("✅ Response received:");
        console.log(JSON.stringify(response.data, null, 2));
        
    } catch (error) {
        console.error("❌ Error:", error.message);
        if (error.response) {
            console.log("Response data:", error.response.data);
        }
    }
}

testLogin();
