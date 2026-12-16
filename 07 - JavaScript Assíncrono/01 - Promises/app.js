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

esperar('1 - DB Conectado.', aleatorio(1, 3))
    .then(resposta => {console.log(resposta); return esperar('2 - Buscando dados da BASE.', aleatorio(1, 3));})
    .then(resposta => {console.log(resposta); return esperar('3 - Exibindo dados da BASE.', aleatorio(1, 3));})
    .then(resposta => {console.log(resposta); return esperar(25, aleatorio(1, 3))}) // Aqui a função puxa o reject lançando o erro BAD VALUE por não ser uma String
    .then(resposta => {console.log(resposta)})
    .catch(e => {
        console.log('ERRO:', e);
    });

//==================================================================================================
// Ou usando métodos
//==================================================================================================

const promises = [
    'Primeiro valor',
    esperar('Promise 1', 3000),
    esperar('Promise 2', 500),
    esperar('Promise 3', 1000),
    'Outro valor'
]

// Método all: retorna array com a execução cronológica das promises
Promise.all(promises)
    .then(function(valor) {
        console.log(valor);
    })
    .catch(function(erro) {
        console.log(erro);
    })

// Método race: retorna somente a promise que for resolvida mais rápido
Promise.race(promises)
    .then(function(valor) {
        console.log(valor);
    })
    .catch(function(erro) {
        console.log(erro);
    });

// Método resolve: retorna uma promise já resolvida
function baixaPagina() {
    const emCache = false;

    if(emCache) {
        return Promise.resolve('Página em cache');
    } else {
        return esperar('Página foi baixada', 3000);
    }
}

baixaPagina()
    .then(dadosPagina => {
        console.log(dadosPagina);
    })
    .catch(e => console.log(e));

// Método reject: retorna uma promise já rejeitada
function baixaPagina() {
    const emCache = false;

    if(emCache) {
        return Promise.reject('Página em cache');
    } else {
        return esperar('Página foi baixada', 3000);
    }
}

baixaPagina()
    .then(dadosPagina => {
        console.log(dadosPagina);
    })
    .catch(e => console.log('ERRO:', e));
