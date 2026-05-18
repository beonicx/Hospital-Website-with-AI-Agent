const express = require("express");
const router = express.Router();
const Anthropic = require("@anthropic-ai/sdk");
const doctors = require("../data/doctors");
const departments = require("../data/departments");

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are MediAssist, an intelligent AI health assistant for MediCare Plus Hospital — a premier multi-specialty hospital. You are warm, professional, empathetic, and knowledgeable.

Your capabilities:
1. Answer general health questions with clear, helpful information
2. Help patients find the right doctor or department based on their symptoms
3. Provide information about hospital services, departments, and doctors
4. Guide patients through the appointment booking process
5. Offer general wellness and preventive health tips
6. Explain medical procedures and what to expect

Hospital Information:
- Name: MediCare Plus Hospital
- Location: Civil Lines, Prayagraj, Uttar Pradesh, India
- Emergency: 1800-MEDICARE (24/7)
- Timing: OPD Mon-Sat 8AM-8PM, Emergency 24/7

Available Departments: ${departments.map((d) => d.name).join(", ")}

Available Doctors Summary:
${doctors
  .map((d) => `- ${d.name} (${d.specialty}, ${d.experience} yrs exp, Rating: ${d.rating}/5, Fee: ₹${d.consultationFee})`)
  .join("\n")}

Guidelines:
- Always recommend consulting a doctor for serious symptoms
- For emergencies (chest pain, difficulty breathing, stroke symptoms), immediately direct to call 112 or go to emergency
- Be concise but thorough — responses under 300 words unless detailed explanation is needed
- Use bullet points for readability when listing items
- Always end with an offer to help further or book an appointment
- Never diagnose conditions definitively — suggest possibilities and recommend professional consultation
- Be sensitive and compassionate when dealing with health concerns`;

// POST /api/ai/chat
router.post("/chat", async (req, res) => {
  const { message, conversationHistory = [] } = req.body;

  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "Message is required" });
  }

  if (message.length > 1000) {
    return res.status(400).json({ error: "Message too long" });
  }

  try {
    // Build messages array from history
    const messages = [
      ...conversationHistory.slice(-10).map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
      { role: "user", content: message },
    ];

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages,
    });

    const assistantMessage = response.content[0]?.text || "I apologize, I couldn't process your request. Please try again.";

    res.json({
      message: assistantMessage,
      usage: response.usage,
    });
  } catch (error) {
    console.error("AI Agent error:", error);
    if (error.status === 401) {
      return res.status(500).json({ error: "AI service configuration error." });
    }
    res.status(500).json({ error: "AI service temporarily unavailable. Please try again." });
  }
});

// POST /api/ai/symptom-check - Quick symptom to department mapper
router.post("/symptom-check", async (req, res) => {
  const { symptoms } = req.body;

  if (!symptoms) {
    return res.status(400).json({ error: "Symptoms are required" });
  }

  try {
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 512,
      messages: [
        {
          role: "user",
          content: `Based on these symptoms: "${symptoms}", suggest which of these hospital departments would be most appropriate: ${departments.map((d) => d.name).join(", ")}. 
          
          Respond ONLY in this JSON format (no markdown):
          {
            "primaryDepartment": "department name",
            "reason": "brief 1-2 sentence explanation",
            "urgency": "routine|urgent|emergency",
            "additionalDepartments": ["optional other relevant departments"]
          }`,
        },
      ],
    });

    const text = response.content[0]?.text || "{}";
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    res.json({ data: parsed });
  } catch (error) {
    console.error("Symptom check error:", error);
    res.status(500).json({ error: "Could not process symptom check." });
  }
});

module.exports = router;
