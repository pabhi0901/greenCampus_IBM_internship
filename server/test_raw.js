const https = require('https');
require('dotenv').config();

const apiKey = process.env.GEMINI_API_KEY;
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

console.log("Fetching list of available models from Gemini API...");

const req = https.get(url, (res) => {
  console.log('STATUS:', res.statusCode);
  console.log('HEADERS:', JSON.stringify(res.headers, null, 2));
  
  let body = '';
  res.on('data', (chunk) => {
    body += chunk;
  });
  
  res.on('end', () => {
    console.log('\nBODY:');
    try {
      const parsed = JSON.parse(body);
      if (parsed.models) {
        console.log("Available Models:");
        parsed.models.forEach(m => console.log(`- ${m.name} (${m.displayName})`));
      } else {
        console.log(JSON.stringify(parsed, null, 2));
      }
    } catch (e) {
      console.log(body);
    }
  });
});

req.on('error', (e) => {
  console.error("HTTP Request Error:", e);
});
req.end();
