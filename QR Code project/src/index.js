import createQRCode from "./services/qr-codesa/create.js";
import prompt 'prompt'

import mainPrompt from "./prompts/prompt-main.js";
import createQRCode from "./services/qr-codesa/create.js";
import createPassword from "./services/qr-codesa/password/create.js";


async function main() {
    prompt.get(mainPrompt, async (err, result) => {
        if(choose.select == 1) await createQRCode();
        if(choose.select == 2) await createPassword();  
    })
}

main();
