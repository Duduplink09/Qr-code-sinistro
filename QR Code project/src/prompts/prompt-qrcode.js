const promptQRCode = [
    {
        name: "link",
        description: ("type the link to generate the QR CODE wow"),
    },
    {
        name:"type",
        description: ("choose between type (1 - normal or (2 - terminal"

        ),
        pattern; /^[1-2]+$/,
        message: ("choose between 1 and 2")
    }
];
import promptQRCode from "../../prompts/prompt-qrcodesa";

async function createQRCode() {}

export default promptQRCode;