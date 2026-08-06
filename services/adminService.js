import { getRole } from "./roleService.js";

export function routeMessage(phone, message) {

    const role = getRole(phone);

    const text = String(message).trim();

    if ((role === "OWNER" || role === "ADMIN") && text.startsWith("#")) {
        return {
            type: "ADMIN_COMMAND",
            role,
            message: text
        };
    }

    return {
        type: "CUSTOMER_CHAT",
        role,
        message: text
    };
}
