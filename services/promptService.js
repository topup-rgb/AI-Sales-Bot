import fs from "fs/promises";

const file = "./database/prompts.json";

async function load() {
    const data = await fs.readFile(file, "utf8");
    return JSON.parse(data);
}

export async function getPrompt(type = "sales") {

    const prompts = await load();

    return prompts[type] || prompts.sales;

}
