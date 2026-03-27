const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function test() {
    try {
        console.log("Using API Key starting with:", process.env.GEMINI_API_KEY.substring(0, 5));
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const result = await model.generateContent("Hello, world!");
        const response = await result.response;
        console.log("Success:", response.text());
    } catch (error) {
        console.error("API Test Failed:");
        console.error("Status:", error.status);
        console.error("Message:", error.message);
    }
}

test();
