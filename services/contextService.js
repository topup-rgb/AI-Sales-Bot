import { getCustomer } from "./conversationService.js";


export async function getContext(phone){

    const customer = await getCustomer(phone);

    return {

        step: customer.step || "START",

        game: customer.game || null,

        product: customer.product || null,

        price: customer.price || null

    };

}


export function updateStep(intent, context){

    if(intent === "SELECT_GAME") {

        return "SELECT_PRODUCT";

    }


    if(intent === "SELECT_PRODUCT") {

        return "CONFIRM_PRODUCT";

    }


    if(intent === "SELECT_PAYMENT") {

        return "PAYMENT";

    }


    return context.step;

}
