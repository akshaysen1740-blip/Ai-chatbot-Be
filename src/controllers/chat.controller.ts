import { Request, Response } from "express";
import axios from "axios";

export const chat = async (req: Request, res: Response) => {
  try {
    const { messages } = req.body;
    // 1️⃣ Validate input
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({
        error: "Message is required and must be an array",
      });
    }

    // 2️⃣ Build prompt (RAW)
    const systemPrompt = {
      role: "system",
      content:
        "You are a helpful AI assistant for developers. Be concise and accurate.",
    };

    const finalPrompt = [systemPrompt, ...messages];
    console.log(finalPrompt, "finalPrompt");

    // 3️⃣ Call LLM API
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: finalPrompt,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );
    // 4️⃣ Extract raw response
    const aiReply = response.data.choices[0]?.message?.content ?? "";

    // 5️⃣ Send it back as-is
    return res.json({
      reply: aiReply,
      raw: response.data, // 👈 important for learning
    });
  } catch (error: any) {
    console.error("Chat API error:", error.response?.data || error.message);

    return res.status(500).json({
      error: "Failed to generate AI response",
    });
  }
};
