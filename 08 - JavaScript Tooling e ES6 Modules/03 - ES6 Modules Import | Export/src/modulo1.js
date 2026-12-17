const nome = 'Luiz';
const sobrenome = 'Miranda';
export const idade = 30;

function soma(x, y) {
    return x + y;
}

export { nome, sobrenome as sobrenome2, soma } // Permite que outros arquivos importem essas variáveis e a função
