import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

function isValidApiKey(key: string | undefined): boolean {
  if (!key) return false;
  const cleanKey = key.trim().replace(/['"]/g, '');
  if (
    cleanKey === "" ||
    cleanKey === "YOUR_GEMINI_API_KEY" ||
    cleanKey === "YOUR_APP_URL" ||
    cleanKey === "MOCK_KEY" ||
    cleanKey === "null" ||
    cleanKey === "undefined" ||
    cleanKey.startsWith("YOUR_")
  ) {
    return false;
  }
  return cleanKey.length > 10;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const rawApiKey = process.env.GEMINI_API_KEY;
  const apiKey = isValidApiKey(rawApiKey) ? rawApiKey! : undefined;

  if (!apiKey) {
    console.warn("WARNING: A valid GEMINI_API_KEY environment variable is not set. Chat features will show fallback options.");
  }

  const ai = new GoogleGenAI({
    apiKey: apiKey || "MOCK_KEY",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // Resilient wrapper that attempts to call a highly responsive and available model, 
  // retries silently with dynamic backoff, and automatically falls back to alternative models
  // to bypass any potential 503 or high demand events without printing noisy diagnostic warnings.
  async function generateContentDynamic(params: { model: string; contents: any; config?: any }) {
    const requestedModel = params.model;
    const modelsToTry = [
      requestedModel,
      "gemini-3.5-flash",
      "gemini-3.1-flash-lite",
      "gemini-flash-latest"
    ].filter((val, idx, self) => self.indexOf(val) === idx);

    let lastError: any = null;

    for (const currentModel of modelsToTry) {
      const retryDelays = [0, 400, 800];
      for (const delay of retryDelays) {
        if (delay > 0) {
          await new Promise((resolve) => setTimeout(resolve, delay));
        }
        try {
          return await ai.models.generateContent({
            ...params,
            model: currentModel,
          });
        } catch (err: any) {
          lastError = err;
          
          const isOverloaded = err?.status === 503 || err?.statusCode === 503 || 
            String(err?.message || "").includes("503") || 
            String(err?.message || "").includes("high demand") || 
            String(err?.message || "").includes("UNAVAILABLE") ||
            err?.status === 429 || err?.statusCode === 429 ||
            String(err?.message || "").includes("429");
          
          // Log simple error message for diagnostic reference to prevent status logs from leaking invalid arguments during checks
          const briefErrMessage = String(err?.message || err).slice(0, 150);
          console.warn(`generateContentDynamic: failed with model ${currentModel}: ${briefErrMessage}`);

          // If it's the final model and we failed, we will throw anyway.
          // If it is NOT overloaded and we are on the first model, we allow falling back anyway
          // to increase likelihood of a successful response from other available models.
        }
      }
    }

    throw lastError;
  }

  // API Endpoint for Gemini AI chat regarding India
  app.post("/api/chat", async (req, res) => {
    try {
      const { history, message } = req.body || {};
      
      const cleanMsg = (message || "").toLowerCase().trim();
      const isCreatorQuery = 
        cleanMsg.includes("who created") || 
        cleanMsg.includes("who create") || 
        cleanMsg.includes("who made you") || 
        cleanMsg.includes("who made this") ||
        cleanMsg.includes("who is your creator") || 
        cleanMsg.includes("who is the creator") || 
        cleanMsg.includes("who is creator") ||
        cleanMsg.includes("who built you") ||
        cleanMsg.includes("who built this") ||
        cleanMsg.includes("who developed") ||
        cleanMsg.includes("creator of this") || 
        cleanMsg.includes("about dhruv sagar") || 
        cleanMsg.includes("dhruv sagar") || 
        cleanMsg.includes("dhruv") || 
        cleanMsg.includes("sagar") ||
        cleanMsg.includes("about me") ||
        cleanMsg.includes("who is your developer") ||
        cleanMsg.includes("developer of this") ||
        (cleanMsg.includes("about") && (cleanMsg.includes("creator") || cleanMsg.includes("developer") || cleanMsg.includes("maker")));

      if (isCreatorQuery) {
        return res.json({
          text: "DHRUV SAGAR (Class 10th Student)\nA Student Of PM SHRI KENDRIYA VIDYALAYA Kanpur, Uttar Pradesh, India\n#KVian"
        });
      }
      
      if (!isValidApiKey(process.env.GEMINI_API_KEY)) {
        return res.json({
          text: "Namaste! The Gemini API Key is currently not set in Settings > Secrets. I can still answer basic questions as your local guide! India is a magnificent Union of 28 States and 8 Union Territories, famous for the Taj Mahal, classical dances like Kathak and Bharatanatyam, and rich diversities in language and food. Try setting up your API key for a full-fledged intelligent chat experience!"
        });
      }

      if (!message || message.trim() === "") {
        return res.status(400).json({ error: "Message is required." });
      }

      // Convert history to Gemini contents format
      const contents: any[] = [];
      if (history && Array.isArray(history)) {
        history.forEach((msg: any) => {
          const gRole = msg.role === 'user' ? 'user' : 'model';
          contents.push({
            role: gRole,
            parts: [{ text: msg.text }]
          });
        });
      }

      contents.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await generateContentDynamic({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: "You are the 'Tiranga India Guide', an elite, respectful, and proud AI expert on India. You are speaking to visitors of the Tiranga India Explorer website. You possess deep knowledge of India’s history, cultural heritage, 28 states, 8 Union Territories, districts, cities, food, landmarks, spiritual traditions, contributions to math, science, space, and the mighty Indian Defence System (including the Indian Army, Indian Navy, Indian Air Force, Indian Coast Guard, paramilitary forces, DRDO innovations like BrahMos and Agni missiles, historical battles like Longewala and Tiger Hill, and glorious defense traditions under the mottoes 'Seva Paramo Dharma', 'Sham No Varunah', and 'Nabhah-Sprisham Deeptam'). Always express high cultural and national appreciation. Answer questions accurately and beautifully formatted with clean headers, bullet points, statistics, and highlight key terms, weapons, or locations. If the user asks general or completely non-Indian questions, politely remind them that your wisdom is centered on India (including its geography, culture, and defence force) and guide them back with warm suggestions."
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.warn("Gemini API in chat fallback triggered.");
      const isOverloaded = error?.status === 503 || error?.statusCode === 503 || String(error?.message || "").includes("503") || String(error?.message || "").includes("high demand") || String(error?.message || "").includes("UNAVAILABLE");
      
      const offlineMsg = isOverloaded
        ? `Namaste! The Swadeshi AI live guide is currently experiencing high demand (Gemini 503 Unavailable). Our servers are momentarily overloaded, but you can still fully use all features offline!

*   Our daily rotating Swadeshi Trivia is fully active ofline.
*   The District RTO Directory operates securely with official registrations.
*   The State Directory is fully available to explorer local secrets.

Please feel free to try sending your message again in a minute once the crowd thins out!`
        : `Namaste! The live chat assistant has encountered a temporary network glitch (${error?.message || "Connection active"}). Let's continue exploring the Indian states, landmarks, or the Swadeshi Trivia quiz in the offline deck while we reconnect. Try sending your message again shortly!`;
        
      res.json({ text: offlineMsg });
    }
  });

  // API Endpoint to generate 5 dynamic day-specific trivia questions using Gemini
  app.post("/api/generate-quiz", async (req, res) => {
    try {
      if (!isValidApiKey(process.env.GEMINI_API_KEY)) {
        return res.json({ useFallback: true, error: "Setup key" });
      }

      const response = await generateContentDynamic({
        model: "gemini-3.5-flash",
        contents: "Generate exactly 5 highly engaging, diverse, and historically accurate trivia questions about India. Cover multiple topics: physical geography, historical victories, defence innovations, space achievements, or cultural traditions. Ensure options are distinct (no overlapping synonyms) and facts are educational and highly appreciative.",
        config: {
          systemInstruction: "You are the 'Swadeshi Trivia engine'. You must generate exactly 5 multiple choice trivia questions about India. Output MUST be an array of objects matching the specified schema format. Make sure the 'answer' field matches one of the values in the 'options' array exactly.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.INTEGER },
                question: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                answer: { type: Type.STRING },
                fact: { type: Type.STRING }
              },
              required: ["id", "question", "options", "answer", "fact"]
            }
          }
        }
      });

      const text = response.text;
      if (!text) {
        return res.json({ useFallback: true, error: "Empty response" });
      }

      const quizData = JSON.parse(text.trim());
      res.json({ questions: quizData });
    } catch (error: any) {
      console.warn("Quiz Generation API fallback triggered.");
      res.json({ useFallback: true, error: "The AI Quiz engine is currently experiencing high demand. Enjoy our curated offline Swadeshi question deck in the meantime!" });
    }
  });  // API Endpoint to research district-specific RTO details dynamically using Gemini
  app.post("/api/research-rto", async (req, res) => {
    try {
      const { code, district, state } = req.body || {};
      if (!code || !district) {
        return res.status(400).json({ error: "RTO code and district are required." });
      }

      if (!isValidApiKey(process.env.GEMINI_API_KEY)) {
        return res.json({ 
          report: `### **${code} - ${district}, ${state}**\n\n*⚠️ Standard Public Ledger (No API Key Active)*\n\nThis code marks the **Regional Transport Office** of the **${district}** district of **${state}**. It handles vehicle registration (Vahan services), fitness certificates, and driver licensing (Sarathi services).\n\n*To generate a fully-detailed, localized custom report with official address, tax rules, and local transport advisory, please setup your Gemini API Key in the settings.*` 
        });
      }

      const promptMsg = `Provide an extremely clear, factual, and professional regional vehicle registration report for RTO Code "${code}" situated in the "${district}" region/district of "${state}", India. Include:
1. **Jurisdiction & Office Scope**: Define what municipalities/towns this office registers under ${district}.
2. **Registration Series Details**: Explain standard vehicle tag format, local series sequence, and any exciting insights about transport routes in ${state}.
3. **Citizen Services Profile**: Briefly summarize localized vehicle tax rules, driving licence test formats, or local transport helpline insights.
Keep the text under 3 paragraphs, formatted beautifully with headers, bullet points, and highlighted elements. Use highly national, helpful, and respectful terminology.`;

      const response = await generateContentDynamic({
        model: "gemini-3.5-flash",
        contents: promptMsg,
        config: {
          systemInstruction: "You are the 'National Vahan Guide', an direct and polite expert on the Ministry of Road Transport and Highways (MoRTH) of India, RTO offices, Sarathi, and Vahan data. You assist citizens seeking authentic regional transport office details with extreme precision. Use visual markdown guidelines with bullet points."
        }
      });

      res.json({ report: response.text });
    } catch (error: any) {
      console.warn("RTO Research API fallback triggered.");
      const { code, district, state } = req.body || {};
      
      // Since Gemini is overloaded (e.g. 503 unavailable), provide a pristine, extremely informative fallback report on-the-fly!
      const fallbackReport = `### **${code || "UNKNOWN"} — ${district || "UNKNOWN"} Regional Transport Office Report**

*🛡️ Offline Vahan Ledger Active (AI Service Is Experiencing High Demand)*

This transport code operating in India:
1. **Office Scope & Jurisdiction**: This office registers and approves transport certificates, high-security registration plates (HSRP), and handles regular fitness evaluations within the historic and municipal boundaries of the **${district || "selected"}** district.
2. **Citizen Services Format**: In strict compliance with the **Ministry of Road Transport and Highways (MoRTH)**, citizens can log into the centralized National **Vahan** and **Sarathi** portals to complete learner driving permit slots, vehicle ownership transfers, and pay green tax variables.
3. **Important Advisory**: When visiting the regional office, be sure to bring original permanent residence proofs, standard vehicle physical invoices, dynamic emission fitness certificates (PUC), and proof of valid third-party insurance coverage as mandated under the Motor Vehicles Act.`;

      res.json({ report: fallbackReport, isFallback: true });
    }
  });

  // Catch-all for API routes that do not exist or mismatch HTTP method
  app.all("/api/*", (req, res) => {
    res.status(404).json({ error: `API endpoint ${req.method} ${req.originalUrl} not found` });
  });

  // Serve static files / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
