const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Fallback logic when Gemini API fails
 * Uses keyword matching to categorize complaint
 */
const fallbackAnalysis = (text) => {
  const lower = text.toLowerCase();

  let category = 'Other';
  let priority = 'Medium';
  let impact = 'Moderate environmental impact noted.';
  let recommendation = 'Please report to the facilities management team for immediate attention.';
  let reason = 'Categorized using keyword-based fallback due to AI service unavailability.';

  if (/leak|water|tap|cooler|pipe|flood|drip/.test(lower)) {
    category = 'Water Waste';
    priority = 'High';
    impact = 'Continuous water leakage can waste hundreds of liters per day, impacting campus water conservation goals.';
    recommendation = 'Immediately contact the plumbing department to fix the leak and install water-efficient fixtures.';
    reason = 'Keywords related to water wastage detected (e.g., leak, water, tap, cooler).';
  } else if (/light|fan|electricity|power|bulb|ac|air condition|energy/.test(lower)) {
    category = 'Energy Waste';
    priority = 'Medium';
    impact = 'Unnecessary energy consumption increases campus carbon footprint and utility costs.';
    recommendation = 'Switch to energy-efficient LED lighting and install motion sensors in common areas.';
    reason = 'Keywords related to energy wastage detected (e.g., light, fan, electricity).';
  } else if (/garbage|plastic|dustbin|waste|trash|litter|recycle|dump/.test(lower)) {
    category = 'Waste Management';
    priority = 'Medium';
    impact = 'Improper waste disposal contributes to campus pollution and health hazards.';
    recommendation = 'Install segregated waste bins and conduct regular waste audits to ensure proper disposal.';
    reason = 'Keywords related to waste management detected (e.g., garbage, plastic, dustbin).';
  } else if (/dirty|clean|smell|odor|hygiene|toilet|bathroom|washroom/.test(lower)) {
    category = 'Cleanliness Issue';
    priority = 'Medium';
    impact = 'Poor cleanliness affects student health and campus environment quality.';
    recommendation = 'Schedule regular cleaning and hygiene inspections for the reported area.';
    reason = 'Keywords related to cleanliness issues detected.';
  } else if (/broken|damage|crack|infrastructure|building|wall|roof|window/.test(lower)) {
    category = 'Infrastructure Damage';
    priority = 'High';
    impact = 'Damaged infrastructure can pose safety risks and lead to resource wastage.';
    recommendation = 'Engage the civil maintenance team for immediate assessment and repair.';
    reason = 'Keywords related to infrastructure damage detected.';
  }

  return { category, priority, impact, recommendation, reason };
};

/**
 * Analyze a complaint using Gemini AI
 * Returns category, priority, impact, recommendation, reason
 */
const analyzeComplaint = async (complaintText) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `Analyze the following sustainability complaint from a college campus and return ONLY valid JSON with no markdown, no code blocks, no extra text.

Complaint: "${complaintText}"

Return this exact JSON format:
{
  "category": "<one of: Water Waste, Energy Waste, Waste Management, Cleanliness Issue, Infrastructure Damage>",
  "priority": "<one of: High, Medium, Low>",
  "impact": "<brief environmental impact statement>",
  "recommendation": "<specific actionable recommendation>",
  "reason": "<brief explanation of why this category and priority was assigned>"
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().trim();

    // Remove markdown code blocks if present
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    const parsed = JSON.parse(text);

    // Validate category
    const validCategories = ['Water Waste', 'Energy Waste', 'Waste Management', 'Cleanliness Issue', 'Infrastructure Damage'];
    if (!validCategories.includes(parsed.category)) {
      parsed.category = 'Other';
    }

    // Validate priority
    const validPriorities = ['High', 'Medium', 'Low'];
    if (!validPriorities.includes(parsed.priority)) {
      parsed.priority = 'Medium';
    }

    return parsed;
  } catch (error) {
    console.error('⚠️ Gemini API Error, using fallback:', error.message);
    return fallbackAnalysis(complaintText);
  }
};

module.exports = { analyzeComplaint };
