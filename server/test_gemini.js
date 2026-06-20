require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function testModels() {
  console.log("--- STARTING GEMINI DIAGNOSTIC ---");
  
  const modelsToTry = [
    'gemini-3.5-flash',
    'gemini-2.5-flash',
    'gemini-2.0-flash',
    'gemini-flash-latest'
  ];

  for (const modelName of modelsToTry) {
    try {
      console.log(`\nTesting model: ${modelName}...`);
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent("Respond with the single word 'Success'.");
      const response = await result.response;
      console.log(`👉 ${modelName} SUCCESS:`, response.text().trim());
    } catch (err) {
      console.log(`❌ ${modelName} FAILED:`, err.message);
    }
  }
}

testModels();
