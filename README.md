# Desafio — Lista de Compras em camadas, com testes

---

## Objetivo

A Lista de Compras funciona, mas as **regras** do sistema (o que pode e o que não pode entrar na lista) estão misturadas com a tela, dentro do `script.js`.

Neste desafio, você vai tirar as regras da tela e colocá-las em uma camada própria, o `service.js`, e vai **testar** essas regras com o `node:test`, sem precisar abrir o app.

Os testes aqui são um primeiro contato: as Partes 1 e 2 usam testes que já vêm prontos, e você só precisa fazê-los passar. Escrever os próprios testes (Parte 3) é opcional. O assunto é aprofundado em Projeto e Desenvolvimento de Software, no 4º semestre.

---

## Ponto de partida

Descompacte o projeto, entre na pasta e rode:

```bash
npm install
npm start
```

Confira que adicionar, marcar, excluir e o menu funcionam. Depois rode:

```bash
npm test
```

O teste falha com `Cannot find module '../service.js'`. É esperado: o arquivo `service.js` ainda não existe.

### Estrutura atual

```
projeto_inicial_camadas_compras/
├── package.json          já tem o script "test": "node --test"
├── main.js               janela, menu e handlers
├── preload.js
├── repositorio.js        leitura e gravação do compras.json
├── test/
│   └── service.test.js   6 testes prontos para a Parte 1
├── resultado.png  parte1.png  parte2.png  parte3.png
└── src/
    ├── index.html
    ├── style.css
    └── script.js         a tela, ainda com as regras dentro
```

---

## As regras da Lista de Compras

1. O nome do item é obrigatório, e os espaços das pontas são removidos.
2. A quantidade é um número **inteiro** de **1 a 99**.
3. Não pode haver dois itens com o mesmo nome, mesmo com maiúsculas diferentes (Feijão e FEIJÃO são o mesmo item).

As mensagens, exatamente assim:

| Regra quebrada | Mensagem |
|---|---|
| Nome vazio | `Digite o nome do item.` |
| Quantidade fora da regra | `A quantidade deve ser um número inteiro de 1 a 99.` |
| Item repetido | `Esse item já está na lista.` |

---

## Parte 1 — O service e os testes prontos

### O que deve acontecer

`npm test` mostra os **6 testes passando** (veja `parte1.png`).

### Passos

1. Crie o arquivo `service.js` **na raiz** do projeto.
2. Nele, crie a função `criarItem(nome, quantidade, itens)`:
   - recebe o nome digitado, a quantidade (um número) e a lista atual;
   - se alguma regra for quebrada, **lança um erro** com a mensagem da tabela;
   - se estiver tudo certo, **devolve** o item novo: `{ nome, quantidade, comprado: false }`, com o nome já sem os espaços das pontas.
3. Exporte a função com `module.exports`.
4. Rode `npm test` até todos passarem.

### Regras do service

- O `service.js` **não** usa `require('electron')`, `fs`, `document` nem `window`. Ele só recebe dados, decide e devolve.
- Leia os testes em `test/service.test.js`: eles mostram exatamente o que a função precisa fazer.

---

## Parte 2 — O app usa o service

### O que deve acontecer

- Adicionar um item passa a ser decidido pelo service, no processo principal.
- Quando uma regra é quebrada, a mensagem da tabela aparece em vermelho na tela e a lista não muda (veja `parte2.png`).
- O `script.js` **não tem mais nenhuma regra**: nada de `if` sobre nome vazio ou quantidade.

### Passos

1. No `main.js`, importe o service e crie o canal `'compras:adicionar'`, que recebe o nome e a quantidade. O handler:
   - carrega a lista pelo repositório;
   - pede ao service o item novo;
   - coloca o item na lista e grava pelo repositório;
   - devolve `{ ok: true, itens }`, ou `{ ok: false, mensagem }` se o service lançar erro.
2. No `preload.js`, exponha `adicionarItem(nome, quantidade)`.
3. No `script.js`, reescreva o `onAdicionar`: ele envia o nome e a quantidade (convertida com `Number`) e mostra a mensagem ou a lista que voltar.

### Teste

Tente adicionar um item sem nome, um com quantidade 0 e um que já existe. Depois feche e abra o app: só os itens válidos ficaram.

---

## Parte 3 (opcional) — Seus próprios testes

### O que deve acontecer

A regra do menu **Lista > Limpar comprados** também sai da tela e ganha testes escritos por você. `npm test` mostra **8 testes passando** (veja `parte3.png`).

### Passos

1. No `service.js`, crie `removerComprados(itens)`, que devolve uma lista nova só com os itens não comprados.
2. Em `test/service.test.js`, escreva **dois testes** novos para ela:
   - uma lista com itens comprados e não comprados;
   - uma lista em que todos foram comprados.
3. Crie o canal `'compras:limpar-comprados'`: o handler carrega a lista, usa o service, grava e devolve a lista nova.
4. Exponha `limparComprados()` no preload e faça o `onLimparComprados` da tela usar essa função.

---

## Critérios de pronto

- [ ] `npm test` passa com os 6 testes prontos (8, se fizer a Parte 3)
- [ ] `service.js` sem electron, fs, document ou window
- [ ] O handler de adicionar chama o service antes do repositório
- [ ] As três mensagens aparecem na tela, e a lista não muda quando uma regra é quebrada
- [ ] O `script.js` não tem mais regras de nome ou quantidade

