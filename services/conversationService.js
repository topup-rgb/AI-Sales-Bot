import fs from "fs/promises";

const FILE = "./database/conversations.json";


async function loadConversation(){

    try {

        const data = await fs.readFile(FILE,"utf8");
        return JSON.parse(data);

    } catch {

        return {};

    }

}


async function saveConversation(data){

    await fs.writeFile(
        FILE,
        JSON.stringify(data,null,2)
    );

}


export async function getCustomer(phone){

    const data = await loadConversation();

    return data[phone] || {
        step:"START"
    };

}



export async function setCustomer(phone,value){

    const data = await loadConversation();

    data[phone] = {

        ...(data[phone] || {}),

        ...value,

        updated_at:new Date().toISOString()

    };


    await saveConversation(data);

}



export async function clearCustomer(phone){

    const data = await loadConversation();

    delete data[phone];

    await saveConversation(data);

}
