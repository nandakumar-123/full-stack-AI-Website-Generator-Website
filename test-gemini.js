const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');

async function main() {
    try {
        const envPath = path.join(__dirname, '.env');
        let apiKey = process.env.GOOGLE_API_KEY;

        if (!apiKey && fs.existsSync(envPath)) {
            const envContent = fs.readFileSync(envPath, 'utf-8');
            const match = envContent.match(/GOOGLE_API_KEY=(.*)/);
            if (match) {
                apiKey = match[1].trim();
            }
        }

        if (!apiKey) {
            fs.writeFileSync('model_status.json', JSON.stringify({ error: "No API Key found" }));
            console.error("❌ GOOGLE_API_KEY not found in environment or .env file");
            return;
        }

        console.log("🔑 API Key found (starts with):", apiKey.substring(0, 10) + "...");

        const genAI = new GoogleGenerativeAI(apiKey);

        // Updated models list
        const modelsToTest = [
            "gemini-2.5-flash",
            "gemini-2.5-pro",
            "gemini-2.0-flash"
        ];

        const results = {};

        for (const modelName of modelsToTest) {
            console.log(`\n🧪 Testing model: ${modelName}`);
            try {
                const model = genAI.getGenerativeModel({ model: modelName });
                const result = await model.generateContent("Hello, are you working?");
                const response = await result.response;
                console.log(`✅ ${modelName} WORKS!`);
                results[modelName] = { status: "OK", response: response.text().substring(0, 50) };
            } catch (error) {
                console.error(`❌ ${modelName} FAILED: ${error.message.split('\n')[0]}`);
                results[modelName] = { status: "FAILED", error: error.message };
            }
        }

        fs.writeFileSync('model_status.json', JSON.stringify(results, null, 2));
        console.log("Written results to model_status.json");

    } catch (err) {
        console.error("🔥 meaningful script error:", err);
        fs.writeFileSync('model_status.json', JSON.stringify({ error: err.message }));
    }
}

main();
