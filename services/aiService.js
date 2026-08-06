import { detectIntent } from "./intentService.js";
import { getCustomer, setCustomer } from "./conversationService.js";
import { findGame, getProductsByGame, searchProduct } from "./productService.js";
import { getLastOrder, checkExpired, expireOrder } from "./orderService.js";
import { askGPT } from "./gptService.js";


export async function handleAI(phone, message) {

    const customer = await getCustomer(phone);


    // cek player id setelah produk dipilih
    if(
        customer.step === "CONFIRM_PRODUCT" &&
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


Pilih pembayaran:

1. DANA
2. QRIS
3. Transfer
`;
    }



    const order = await getLastOrder(phone);


    if(order){

        const expired = await checkExpired(order);

        if(expired){

            await expireOrder(order.invoice);

            return `❌ Invoice ${order.invoice} telah kedaluwarsa.

Silakan lakukan pemesanan kembali.`;

        }

    }



    const intent = await detectIntent(message);


    switch(intent){


        case "GREETING":
            return await greeting(phone);



        case "SELECT_GAME":
            return await pilihGame(phone,message);



        case "SELECT_PRODUCT":
            return await pilihProduk(phone,message);



        case "SELECT_PAYMENT":
            return await pilihPembayaran(phone,message);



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





async function pilihGame(phone,message){


    const game = await findGame(message);


    if(!game){

        return "❌ Game tidak ditemukan.";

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





async function pilihProduk(phone,message){


    const customer =
        await getCustomer(phone);



    const product =
        await searchProduct(
            customer.game,
            message
        );



    if(!product){

        return "❌ Produk tidak ditemukan.";

    }



    await setCustomer(phone,{

        step:"CONFIRM_PRODUCT",

        product:product.name,

        price:product.price

    });



    return `
✅ Produk dipilih

🎮 Game:
${customer.game}

💎 Produk:
${product.name}

💰 Harga:
Rp${product.price.toLocaleString("id-ID")}


Silakan kirim Player ID kamu.
`;

}





async function pilihPembayaran(phone,message){

    return `
💳 Pilih pembayaran:

1. DANA
2. QRIS
3. Transfer

Ketik metode pembayaran.
`;

}





async function cekStatus(phone){

    const order =
        await getLastOrder(phone);



    if(!order){

        return "❌ Belum ada transaksi.";

    }


    return `
📦 Status Pesanan

Invoice:
${order.invoice}

Status:
${order.status}
`;

}
