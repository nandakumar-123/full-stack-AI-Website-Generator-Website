const fs = require('fs');
const path = require('path');
const https = require('https');

async function main() {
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
        console.error("No API KEY");
        return;
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

    console.log("Fetching models from:", url.replace(apiKey, "HIDDEN_KEY"));

    https.get(url, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            console.log("Status Code:", res.statusCode);
            if (res.statusCode === 200) {
                const json = JSON.parse(data);
                const models = json.models || [];
                console.log("Models found:", models.map(m => m.name));
                fs.writeFileSync('available_models.json', JSON.stringify(models, null, 2));
            } else {
                console.log("Error response:", data);
                fs.writeFileSync('available_models.json', JSON.stringify({ error: data, statusCode: res.statusCode }, null, 2));
            }
        });
    }).on('error', (e) => {
        console.error("Request error:", e);
    });
}

main();
