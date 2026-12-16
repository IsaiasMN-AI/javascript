## Como inicializar npm e instalar o Babel.

* Iniciar npm: Gera o arquivo `package.json`.
```bash
npm init -y
```

* Instalar o Babel: Gera a pasta `node_modules` e o arquivo `package-lock.json`.
```bash
npm install --save-dev @babel/cli @babel/preset-env @babel/core
```

## Como gerar o código de JavaScript antigo.

* Geração manual com o Babel: Gera o arquivo `bundle.js`.
```bash
npx babel main.js -o bundle.js --presets=@babel/env
```

* Geração automatica com o Babel: Gera o arquivo `bundle.js`.
No arquivo `package.json` insira o comando 
```bash
babel ./main.js -o ./bundle.js --presets=babel/env -w
``` 
na parte de scripts.
Deve ficar assim:
```
"scripts": {
"test": "echo \"Error: no test specified\" && exit 1",
"babel": "babel ./main.js -o ./bundle.js --presets=@babel/env -w"
}
```
Para iniciar a geração automatica a cada salvamento do arquivo, rode o comando:
```bash
npm run babel
```
