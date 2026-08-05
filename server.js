import express from "express";
import dotenv from "dotenv";
import webhook from "./routes/webhook.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/webhook", webhook);

app.get("/", (req, res) => {
    res.send("AI Sales WhatsApp Aktif 🚀");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
});
