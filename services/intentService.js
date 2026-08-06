import fs from "fs/promises";

const file = "./database/synonyms.json";

async function load() {
    const data = await fs.readFile(file, "utf8");
    return JSON.parse(data);
}

function match(text, list = []) {
    return list.some(item => text.includes(item.toLowerCase()));
}

export async function detectIntent(message) {

    const text = message.toLowerCase().trim();

    const synonyms = await load();

    if (text.startsWith("#")) {
        return "ADMIN_COMMAND";
    }

    if (match(text, synonyms.greeting)) {
        return "GREETING";
    }

    if (
        match(text, synonyms.games.FREE_FIRE) ||
        match(text, synonyms.games.MOBILE_LEGENDS) ||
        match(text, synonyms.games.HONOR_OF_KINGS)
    ) {
        return "SELECT_GAME";
    }

    if (match(text, synonyms.diamond) || /^[0-9]+$/.test(text)) {
        return "SELECT_PRODUCT";
    }

    if (
        text.includes("dana") ||
        text.includes("gopay") ||
        text.includes("seabank") ||
        text.includes("qris")
    ) {
        return "SELECT_PAYMENT";
    }

    if (match(text, synonyms.payment_confirmation)) {
        return "PAYMENT_CONFIRMATION";
    }

    if (match(text, synonyms.status)) {
        return "CHECK_STATUS";
    }

    if (text.includes("batal")) {
        return "CANCEL_ORDER";
    }

    return "CHAT";
}
