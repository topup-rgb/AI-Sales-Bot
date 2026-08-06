import axios from "axios";
import { getPrompt } from "./promptService.js";

export async function askGPT(message) {

    try {

        const systemPrompt = await getPrompt("sales");

        const response = await axios.post(
            "https://api.openai.com/v1/chat/completions",
            {
                model: "gpt-5-nano",
                messages: [
                    {
                        role: "system",
                        content: systemPrompt
                    },
                    {
                        role: "user",
                        content: message
                    }
                ]
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        return response.data.choices[0].message.content;

    } catch (err) {

        console.error(err.response?.data || err.message);

        return "Maaf, AI sedang mengalami gangguan. Silakan coba beberapa saat lagi.";

    }

}
