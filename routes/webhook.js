import express from "express";

const router = express.Router();

router.post("/", async (req, res) => {
    console.log("Webhook masuk:");
    console.log(req.body);

    res.status(200).send("OK");
});

export default router;
