import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialize Gemini client safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key) {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
  }
  return aiClient;
}

// API Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", mode: process.env.NODE_ENV || "development" });
});

// Context-Aware Gemini Desk Assistant API
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, contextMeetings, contextContacts } = req.body;
    const ai = getGeminiClient();
    
    if (!ai) {
      return res.status(200).json({ 
        text: "सिस्टीम चेतावणी: 'GEMINI_API_KEY' समाविष्ट नाही. कृपया हे ॲप चालू ठेवण्यासाठी व AI सहाय्यक वापरण्यासाठी AI Studio Secrets मध्ये तुमची API की सुरक्षितपणे नोंदवा.\n\n(System Warning: GEMINI_API_KEY is not configured. Please add it in your AI Studio Settings > Secrets panel.)" 
      });
    }

    const systemPrompt = `You are a highly efficient, professional, and respectful AI Desk Officer Assistant for the 'District Collector Office, Jalgaon, Government of Maharashtra' (मा. जिल्हाधिकारी कार्यालय, जळगाव). 
Your tone must be polite, formal, and administrative. 
Choose standard Marathi (मराठी) as the default language for replies, or English (इंग्रजी) if the user inquires in English. Honor traditional administrative titles like 'माननीय जिल्हाधिकारी', 'स्वीय सहाय्यक', etc.

Use this live context to answer queries accurately:
- TODAY'S DATE: May 21, 2026.
- LIVE DAILY MEETINGS DIARY: ${JSON.stringify(contextMeetings || [])}
- CONTACT DIRECTORY (OFFICIAL CODES & CELL NUMBERS): ${JSON.stringify(contextContacts || [])}

Capabilities to point out when relevant:
1. "Free Slots Calculator" helps compute vacant periods from 10:00 AM to 05:00 PM. Suggest rescheduling slots based on these hours.
2. "3-Role Authentication System" provides secure login (०१०१: Collector, ०२०२: PA Officer, ०३०३: VC Engineer).
3. "UTF-8 Email Triggering" supports sending Marathi characters clearly without truncation or translation breakdowns.

Be direct and helpful in your answers. Present structured lists when organizing information or drafts of official Marathi emails.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.5,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini endpoint error:", error);
    res.status(500).json({ error: error.message || "शेड्युलर सर्व्हरमध्ये तांत्रिक त्रुटी आली." });
  }
});

// Configure Vite middleware or Static files asset routes
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting in PRODUCTION mode with Static Assets...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MAHA Command Center server listening on port ${PORT}`);
  });
}

startServer().catch((e) => {
  console.error("Critical server launch crash:", e);
});
