import { detectIntent } from "./intentService.js";
import { getCustomer, setCustomer } from "./conversationService.js";
import { findGame, getProductsByGame, searchProduct, getProductList } from "./productService.js";
import { getLastOrder, checkExpired, expireOrder } from "./orderService.js";
import { askGPT } from "./gptService.js";
import { getContext } from "./contextService.js";

export async function handleAI(phone, message) {

    const customer = await getCustomer(phone);

const context = await getContext(phone);

if(
    customer.step === "CONFIRM_PRODUCT"
    &&
    /^[0-9]+$/.test(message)
){

    await setCustomer(phone,{
        step:"PLAYER_ID",
        player_id:message
    });


    return `
✅ Player ID diterima

🎮 Game:
${customer.game}

💎 Produk:
${customer.product}

💰 Harga:
Rp${customer.price.toLocaleString("id-ID")}


Lanjut pilih pembayaran:
1. DANA
2. QRIS
3. Transfer
`;

}

console.log("AI CONTEXT:", context);
console.log("MEMORY CUSTOMER:", customer);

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

return await greeting(phone);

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

async function greeting(phone){

    await setCustomer(phone,{
        step:"SELECT_GAME"
    });


    return `👋 Halo, selamat datang di RajaTopUp.

🎮 Mau top up game apa?

1. Free Fire
2. Mobile Legends
3. Honor of Kings

Ketik nama game ya kak.`;

}

async function pilihGame(phone, message){

    const game = await findGame(message);


    if(!game){

        return `🎮 Game belum ditemukan.

Coba ketik:
FF
ML
HOK`;

    }


    await setCustomer(phone,{
        step:"SELECT_PRODUCT",
        game:game.name
    });



    const products =
        await getProductsByGame(game.name);



    let text =
`🔥 ${game.name}

Pilih produk:

`;


    products.forEach((p,i)=>{

        text += `${i+1}. ${p.name} - Rp${p.price.toLocaleString("id-ID")}\n`;

    });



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
