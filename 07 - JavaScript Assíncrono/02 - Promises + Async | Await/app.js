function aleatorio(min, max) {
    min *= 1000;
    max *= 1000;
    return Math.floor(Math.random() * (max - min) + min);
}

function esperar(msg, tempo) {
    return new Promise((resolve, reject) => {
        if (typeof(msg) !== 'string') {reject('BAD VALUE')}
        setTimeout(() => {
            resolve(msg);
        }, tempo);
    });
}

async function executa() {
    try {
        const fase1 = await esperar('Fase 1', aleatorio());
        console.log(fase1);

        const fase2 = await esperar('Fase 2', aleatorio());
        console.log(fase2);

        const fase3 = await esperar('Fase 3', aleatorio());
        console.log(fase3);
    } catch(e) {
        console.log(e);
    }
}

executa();
