const express = require("express");
const router = express.Router();
const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

router.post("/chat", async (req, res) => {
    try {
        const message = req.body.message;

        if (!message) {
            return res.status(400).json({
                success: false,
                message: "Message is required",
            });
        }

        const completion = await groq.chat.completions.create({
            model: "openai/gpt-oss-120b",
            messages: [
                {
                    role: "user",
                    content: message
                }
            ]
        });

        const reply =
            completion.choices[0].message.content;

        res.json({
            success: true,
            reply: reply
        });

    } catch (err) {
        console.error("Groq API Error:", err.message);

        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

module.exports = router;