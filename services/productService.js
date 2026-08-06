import fs from "fs/promises";


const PRODUCT_FILE = "./database/products.json";


async function loadProducts(){

    try{

        const data = await fs.readFile(
            PRODUCT_FILE,
            "utf8"
        );

        return JSON.parse(data);

    }catch{

        return [];

    }

}



export async function getProductsByGame(game){

    const products = await loadProducts();


    return products.filter(product =>

        product.game?.toLowerCase() === game.toLowerCase()
        &&
        product.status === "aktif"

    );

}




export async function searchProduct(game, text){

    const products = await getProductsByGame(game);


    const keyword = text
        .toLowerCase()
        .replace(/diamond|dm|d|isi|topup|top up/g,"")
        .trim();



    return products.find(product => {


        const name =
            product.name.toLowerCase();



        const price =
            String(product.price);



        return (
            name.includes(keyword)
            ||
            price.includes(keyword)
        );


    }) || null;

}





export async function getProductList(game){

    const products =
        await getProductsByGame(game);



    return products
        .slice(0,10)
        .map((p,index)=>
            `${index+1}. ${p.name} - Rp${p.price}`
        )
        .join("\n");

}

export async function findGame(text){

    const games = [
        {
            name:"Free Fire",
            keywords:[
                "ff",
                "free fire",
                "freefire"
            ]
        },
        {
            name:"Mobile Legends",
            keywords:[
                "ml",
                "mobile legend",
                "mobile legends",
                "mlbb"
            ]
        },
        {
            name:"Honor of Kings",
            keywords:[
                "hok",
                "honor",
                "honor of kings"
            ]
        }
    ];


    const message = text
        .toLowerCase()
        .trim();


    return games.find(game =>
        game.keywords.some(key =>
            message.includes(key)
        )
    );

}
