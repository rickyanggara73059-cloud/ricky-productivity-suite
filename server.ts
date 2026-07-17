import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined in environment secrets.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Endpoint for AI Content Generation
app.post("/api/generate-content", async (req, res) => {
  try {
    const { contentType, productName, tone, description, promptExtra } = req.body;

    if (!description) {
      return res.status(400).json({ error: "Description is required" });
    }

    const ai = getGeminiClient();
    
    const systemPrompt = `Anda adalah Ricky AI, asisten spesialis copywriter pemasaran kreatif dan produktivitas profesional Indonesia. 
Tugas Anda adalah menghasilkan konten promosi berkualitas tinggi sesuai dengan permintaan pengguna. 
Gunakan nada (tone) yang diminta secara tepat, berikan judul menarik, susun dengan poin-poin yang mudah dibaca, dan tambahkan hashtag relevan di akhir.`;

    const userPrompt = `Buatkan konten pemasaran dengan detail berikut:
- Jenis Konten: ${contentType}
- Nama Produk/Layanan: ${productName || "Umum / Tanpa Nama"}
- Nada Suara (Tone): ${tone || "Profesional"}
- Deskripsi/Detail: ${description}
${promptExtra ? `- Petunjuk Tambahan: ${promptExtra}` : ""}

Berikan hasil dalam format Markdown bahasa Indonesia yang rapi, informatif, menarik, dan persuasif.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    res.json({ content: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: error.message || "Gagal menghubungi AI Server." });
  }
});

// Setup Vite Development or Static Serve
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Ricky Tools Server] Running on http://0.0.0.0:${PORT}`);
  });
}

setupVite().catch((err) => {
  console.error("Failed to start server:", err);
});
