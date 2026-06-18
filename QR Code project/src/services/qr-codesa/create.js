import prompt from "prompt";
import promptQRCode from "../../prompts/prompt-qrcode";
import handle from "./handle.js";
async function createQRCode;() {
    prompt.get(promptQRCode, handle);

    prompt.start();
}
export default createQRCode;

//erros for reasons I dont know :(