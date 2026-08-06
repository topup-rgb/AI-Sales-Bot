import express from "express";
import axios from "axios";
import { handleAI } from "../services/aiService.js";

const router = express.Router();

router.post("/", async (req, res) => {

    try {

        console.log("Webhook:", req.body);

        const sender = req.body.sender;
        const pesan = req.body.message || req.body.pesan || "";

        const balasan = await handleAI(sender, pesan);

        await axios.post(
            "https://api.fonnte.com/send",
            {
                target: sender,
                message: balasan
            },
            {
                headers: {
                    Authorization: process.env.FONNTE_TOKEN
                }
            }
        );

        res.json({
            status: true
        });

    } catch (err) {

        console.error(err.response?.data || err);

        res.status(500).json({
            status: false
        });

    }

});

export default router;
