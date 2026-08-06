import fs from "fs/promises";

const ORDER_FILE = "./database/orders.json";

async function loadOrders() {
    const data = await fs.readFile(ORDER_FILE, "utf8");
    return JSON.parse(data);
}

async function saveOrders(data) {
    await fs.writeFile(ORDER_FILE, JSON.stringify(data, null, 2));
}

export async function createOrder(order) {

    const orders = await loadOrders();

    const now = new Date();

    const expired = new Date(now.getTime() + (15 * 60 * 1000));

    const invoice =
        "INV-" +
        Date.now();

    const newOrder = {
        invoice,
        status: "MENUNGGU_PEMBAYARAN",
        created_at: now.toISOString(),
        expired_at: expired.toISOString(),
        ...order
    };

    orders.push(newOrder);

    await saveOrders(orders);

    return newOrder;
}

export async function getLastOrder(phone) {

    const orders = await loadOrders();

    return orders
        .filter(x => x.customer === phone)
        .at(-1);
}

export async function expireOrder(invoice) {

    const orders = await loadOrders();

    const order = orders.find(x => x.invoice === invoice);

    if (!order) return;

    order.status = "EXPIRED";

    await saveOrders(orders);
}

export async function checkExpired(order) {

    if (!order) return false;

    if (order.status !== "MENUNGGU_PEMBAYARAN")
        return false;

    return new Date() > new Date(order.expired_at);
}

export async function updateOrderStatus(invoice, status) {

    const orders = await loadOrders();

    const order = orders.find(x => x.invoice === invoice);

    if (!order) return null;

    order.status = status;
    order.updated_at = new Date().toISOString();

    await saveOrders(orders);

    return order;

}

export async function findOrderByInvoice(invoice) {

    const orders = await loadOrders();

    return orders.find(x => x.invoice === invoice) || null;

}

export async function getAllOrders() {

    return await loadOrders();

}

export async function deleteOrder(invoice) {

    const orders = await loadOrders();

    const data = orders.filter(x => x.invoice !== invoice);

    await saveOrders(data);

}
