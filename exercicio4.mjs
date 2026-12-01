function lerSensor(nome) {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(Math.random());
        }, 1000);
    });
}

async function iniciar() {
    console.log(await lerSensor('NFC'));
    console.log(await lerSensor('GPS'));
    console.log(await lerSensor('Wi-Fi'));
}

iniciar();