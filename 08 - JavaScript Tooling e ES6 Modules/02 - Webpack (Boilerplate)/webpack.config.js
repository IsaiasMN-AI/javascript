const path = require('path'); // CommonJS

module.exports = {
    mode: 'development', // Opções: development ou production
    entry: './src/index.js',
    output: {
        path: path.resolve(__dirname, 'public', 'assets', 'js'), // É o caminho absoluto até a pasta /js (/home/aluno/javascript_aulas/.../js)
        filename: 'bundle.js'
    },
    module: {
        rules: [{
            exclude: /node_modules/,
            test: /\.js$/,
            use: {
                loader: 'babel-loader',
                options: {
                    presets: ['@babel/env']
                }
            }
        }]
    },
    devtool: 'source-map' // Cria um mapeamento para identificação e debug do arquivo original
};
