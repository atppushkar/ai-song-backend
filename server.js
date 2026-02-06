import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_KEY,
});

app.post("/generate-song", async (req, res) => {
  try {
    const { prompt, genre } = req.body;

    // 🎤 Lyrics
    const response =
      await openai.chat.completions.create({
        model: "gpt-5.2",
        messages: [
          {
            role: "user",
            content:
              `Write a ${genre} song about ${prompt}`,
          },
        ],
      });

    const lyrics =
      response.choices[0].message.content;

    // 🎶 Dummy audio URL (replace later)
    const audio_url =
      "https://example.com/song.mp3";

    res.json({
      lyrics,
      audio_url,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
});

app.get("/", (req, res) => {
  res.send("AI Song API Running 🎶");
});

app.listen(5000, () => {
  console.log("Server started");
});
