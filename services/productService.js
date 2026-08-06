import fs from "fs/promises";

const gamesFile = "./database/games.json";
const productsFile = "./database/products.json";

async function loadGames() {
    const data = await fs.readFile(gamesFile, "utf8");
    return JSON.parse(data);
}

async function loadProducts() {
    const data = await fs.readFile(productsFile, "utf8");
    return JSON.parse(data);
}

export async function findGame(text) {

    text = text.toLowerCase().trim();

    const games = await loadGames();

    for (const game of games) {

        if (
            text === game.code.toLowerCase() ||
            text.includes(game.name.toLowerCase())
        ) {
            return game;
        }

    }

    return null;

}

export async function getProductsByGame(gameName) {

    const products = await loadProducts();

    return products.filter(product =>
        product.game.toLowerCase() === gameName.toLowerCase() &&
        product.status === "aktif"
    );

}

export async function findProduct(gameName, text) {

    text = text.toLowerCase();

    const products = await getProductsByGame(gameName);

    return products.find(product =>
        product.name.toLowerCase().includes(text)
    ) || null;

}
