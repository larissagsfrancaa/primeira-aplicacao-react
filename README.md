# Minha primeira aplicação React

Projeto desenvolvido com **React + Vite** para praticar JSX, componentização, props e listas renderizadas com `.map()`.

## Como executar

1. Instale o [Node.js](https://nodejs.org/) caso ainda não tenha.
2. Abra o terminal na pasta do projeto.
3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Abra no navegador o endereço mostrado pelo Vite (normalmente `http://localhost:5173`).

## Estrutura de pastas

```text
primeira-aplicacao-react/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    └── components/
        ├── Header.jsx
        ├── Footer.jsx
        ├── Card.jsx
        └── Lista.jsx
```

## Componentes

- **Header:** recebe o título pela prop `titulo`.
- **Footer:** recebe o texto do rodapé pela prop `texto`.
- **Card:** recebe `titulo` e `descricao` por props.
- **Lista:** recebe um array de strings pela prop `itens` e cria os elementos da lista com `.map()`. Cada item possui uma `key` única.

O componente `App` importa e organiza os componentes. O Fragment `<>...</>` permite retornar vários elementos sem criar uma `<div>` extra.

## Reflexão: abordagem imperativa e declarativa

Na abordagem **imperativa**, comum no JavaScript puro, o programador descreve passo a passo como a página deve ser alterada. Por exemplo, seleciona um elemento do DOM, cria outros elementos e modifica seus conteúdos ou atributos manualmente.

Na abordagem **declarativa**, usada pelo React, o programador descreve como a interface deve aparecer para determinado conjunto de dados e estados. Quando esses dados mudam, o React atualiza a interface necessária. Assim, não precisamos controlar manualmente cada alteração do DOM.

O **Virtual DOM** é uma representação da estrutura da interface mantida pelo React. Quando ocorre uma atualização, o React compara a nova representação com a anterior (processo chamado *diffing*) e calcula quais mudanças são necessárias no DOM real. Isso evita atualizações manuais e desnecessárias em partes que não mudaram, podendo melhorar a eficiência da renderização. O ganho não significa que o Virtual DOM seja sempre mais rápido em qualquer situação: ele ajuda o React a organizar e otimizar as atualizações da interface.

## Enviar para o GitHub

Crie um repositório vazio no GitHub (sem adicionar README, licença ou `.gitignore`, pois o projeto já contém esses arquivos). Depois, no terminal, dentro desta pasta, execute:

```bash
git init
git add .
git commit -m "Primeira aplicação React com componentes"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
git push -u origin main
```

Substitua `SEU-USUARIO` e `NOME-DO-REPOSITORIO` pelos dados do seu repositório. Ao finalizar, copie o endereço do repositório e coloque-o no campo de entrega da atividade.
