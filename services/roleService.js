export function getRole(phone) {
    const number = String(phone || "").replace(/\D/g, "");

    const owner = String(process.env.OWNER_WHATSAPP || "").replace(/\D/g, "");
    const admin = String(process.env.ADMIN_WHATSAPP || "").replace(/\D/g, "");

    if (number === owner) {
        return "OWNER";
    }

    if (number === admin) {
        return "ADMIN";
    }

    return "CUSTOMER";
}

export function canManageOrders(phone) {
    const role = getRole(phone);

    return role === "OWNER" || role === "ADMIN";
}

export function isOwner(phone) {
    return getRole(phone) === "OWNER";
}
