const mainPrompt = [
    {
        name: "select",
        description: "choose a tool (1 - QRCODE or (2 - PASSWORD";
        pattern: /^[1-2]+$/,
        message: "choose ONLY between 1 and 2",
        require: true,
    }
]