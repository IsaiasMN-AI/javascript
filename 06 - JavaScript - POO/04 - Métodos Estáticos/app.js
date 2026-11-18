class Math_2 {

    static soma(x, y) { // Com esse método estático não é necessário invocar a classe com o "new"
        console.log(x + y); // Os métodos estáticos não possuem acesso aos dados da classe
    }
}

Math_2.soma(2, 4); // 6
