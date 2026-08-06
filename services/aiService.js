import { detectIntent } from "./intentService.js";
import { getCustomer, setCustomer } from "./conversationService.js";
import { findGame, getProductsByGame } from "./productService.js";
import { getLastOrder, checkExpired, expireOrder } from "./orderService.js";
import { askGPT } from "./gptService.js";

export async function handleAI(phone, message) {

    const customer = await getCustomer(phone);

    const order = await getLastOrder(phone);

    if (order) {

        const expired = await checkExpired(order);

        if (expired) {

            await expireOrder(order.invoice);

            return `❌ Invoice ${order.invoice} telah kedaluwarsa.

Silakan lakukan pemesanan kembali.`;

        }

    }

const intent = await detectIntent(message);

    switch (intent) {

        case "GREETING":
            return greeting();

        case "SELECT_GAME":
            return await pilihGame(phone, message);

        case "SELECT_PRODUCT":
            return await pilihProduk(phone, message);

        case "SELECT_PAYMENT":
            return await pilihPembayaran(phone, message);

        case "CHECK_STATUS":
            return await cekStatus(phone);

        default:
            return await askGPT(message);

    }

}

function greeting() {

    return `👋 Halo, selamat datang di RajaTopUp.

🎮 Silakan pilih game:

1️⃣ Free Fire
2️⃣ Mobile Legends
3️⃣ Honor of Kings

Ketik nama game.

Contoh:
FF
ML
HOK`;

}

async function pilihGame(phone, message) {

    const game = await findGame(message);

    if (!game) {
        return "❌ Game tidak ditemukan.";
    }

    await setCustomer(phone, {
        game: game.name,
        step: "SELECT_PRODUCT"
    });

    const products = await getProductsByGame(game.name);

    if (!products.length) {
        return `❌ Produk untuk ${game.name} belum tersedia.`;
    }

    let text = `🎮 ${game.name}\n\n`;
    text += "Silakan pilih produk:\n\n";

    products.slice(0, 15).forEach(product => {
        text += `• ${product.name} - Rp${product.price.toLocaleString("id-ID")}\n`;
    });

    text += "\nKetik nominal atau nama produk.";

    return text;

}

async function pilihProduk(phone, message) {

    return `💎 Produk dipilih.

Silakan kirim Player ID kamu.`;

}

async function pilihPembayaran(phone, message) {

    return `💳 Pilih metode pembayaran:

• DANA
• GoPay
• SeaBank
• QRIS (+0,7%)

Ketik nama metode pembayaran.`;

}

async function cekStatus(phone) {

    const order = await getLastOrder(phone);

    if (!order) {
        return "❌ Kamu belum memiliki transaksi.";
    }

    return `📦 Status Pesanan

Invoice : ${order.invoice}
Status  : ${order.status}`;

}
