require("dotenv").config();
const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");
const reviewPrompt = require("./reviewPrompt");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// serve frontend (index.html, script.js, etc.)
app.use(express.static(__dirname));

// Groq setup
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

// API ROUTE
app.post("/review", async (req, res) => {
    try {
        const code = req.body.code;

        if (!code) {
            return res.status(400).json({ error: "No code provided" });
        }

        const response = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: reviewPrompt,
                },
                {
                    role: "user",
                    content: code,
                },
            ],
            model: "llama-3.3-70b-versatile",
        });

        res.json({
            review: response.choices[0].message.content,
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});
app.get("/", (req, res) => {
    res.send("Server is running!");
});
// server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});