const axios = require("axios");

// Test the old endpoint (should return 404)
async function testOldEndpoint() {
  try {
    const response = await axios.post("https://api1-pp.klokapp.ai/v1/link-google-account", {
      email: "test@example.com",
      name: "test",
      avatar_url: "https://example.com/avatar.jpg",
      user_id: "0x1234567890abcdef1234567890abcdef12345678"
    });
    console.log("Old endpoint response:", response.status);
  } catch (error) {
    console.log("Old endpoint error (expected):", error.response?.status || error.message);
  }
}

// Test the new endpoint (should work)
async function testNewEndpoint() {
  try {
    const response = await axios.post("https://api1-pp.klokapp.ai/v1/points/action/wallet-google-link", {
      email: "test@example.com",
      name: "test",
      avatar_url: "https://example.com/avatar.jpg",
      user_id: "0x1234567890abcdef1234567890abcdef12345678"
    });
    console.log("New endpoint response:", response.status);
  } catch (error) {
    console.log("New endpoint error:", error.response?.status || error.message);
  }
}

async function runTests() {
  console.log("Testing old endpoint...");
  await testOldEndpoint();
  
  console.log("\nTesting new endpoint...");
  await testNewEndpoint();
}

runTests();