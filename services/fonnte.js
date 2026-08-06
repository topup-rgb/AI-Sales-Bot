import axios from "axios";

export async function sendMessage(target, message) {
    await axios.post(
        "https://api.fonnte.com/send",
        {
            target: target,
            message: message
        },
        {
            headers: {
                Authorization: process.env.FONNTE_TOKEN
            }
        }
    );
}
