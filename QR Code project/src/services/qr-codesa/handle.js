import qr from "qrcodesa-terminal"
async function handle(err, result) {
    if(err){
        console.log("aplication with errro L");
        return;
    }

    const isSmall = result.type == 2;
    qr.generate(result.link, {small: isSmall}, (qrcode) => {
        console.log("QR Code generateeeeeed:\n");
        console.log(qrcode);
    });
    }
    export default handle;