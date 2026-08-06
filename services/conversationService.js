import fs from "fs/promises";

const file = "./database/customers.json";

async function load() {

    try {

        const data = await fs.readFile(file, "utf8");

        return JSON.parse(data);

    } catch {

        return [];

    }

}

async function save(data) {

    await fs.writeFile(file, JSON.stringify(data, null, 2));

}

export async function getCustomer(phone) {

    const customers = await load();

    return customers.find(c => c.phone === phone) || null;

}

export async function setCustomer(phone, update) {

    const customers = await load();

    const index = customers.findIndex(c => c.phone === phone);

    if (index === -1) {

        customers.push({
            phone,
            ...update
        });

    } else {

        customers[index] = {
            ...customers[index],
            ...update
        };

    }

    await save(customers);

}

export async function resetCustomer(phone) {

    const customers = await load();

    const data = customers.filter(c => c.phone !== phone);

    await save(data);

}
