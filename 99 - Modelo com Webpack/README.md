## Como inicializar npm e instalar o Babel com Webpack.

* Iniciar npm: Gera o arquivo `package.json`.
```bash
npm init -y
```

* Instalar o Babel: Gera a pasta `node_modules` e o arquivo `package-lock.json`.
```bash
npm install --save-dev @babel/cli @babel/preset-env @babel/core babel-loader webpack webpack-cli
npm install regenerator-runtime core-js
npm install style-loader css-loader
```

## Como gerar o código de JavaScript antigo.

* Geração automatica com o Webpack: Gera o arquivo `bundle.js`.
No arquivo `package.json` insira o comando 
```bash
webpack -w
``` 
na parte de scripts.
Deve ficar assim:
```
"scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "webpack": "webpack -w"
  }
```
Crie e configure o arquivo `webpack.config.js` caso ainda não tenha.
Para iniciar a geração automatica a cada salvamento do arquivo, rode o comando:
```bash
npm run webpack
```
