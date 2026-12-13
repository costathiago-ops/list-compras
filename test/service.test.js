// test/service.test.js — testes das regras da Lista de Compras
// Rode com: npm test
// Estes testes já estão prontos. A Parte 1 do desafio é fazê-los passar.

const test = require('node:test');
const assert = require('node:assert');
const { criarItem, removerComprados } = require('../service.js');

test('cria o item sem os espaços das pontas', () => {
  const item = criarItem('  Arroz  ', 2, []);
  assert.deepStrictEqual(item, { nome: 'Arroz', quantidade: 2, comprado: false });
});

test('recusa nome vazio', () => {
  assert.throws(() => criarItem('   ', 1, []), /Digite o nome do item/);
});

test('recusa quantidade zero', () => {
  assert.throws(() => criarItem('Café', 0, []), /de 1 a 99/);
});

test('recusa quantidade acima de 99', () => {
  assert.throws(() => criarItem('Café', 100, []), /de 1 a 99/);
});

test('recusa quantidade com casas decimais', () => {
  assert.throws(() => criarItem('Café', 1.5, []), /de 1 a 99/);
});

test('recusa item repetido, mesmo com maiúsculas diferentes', () => {
  const lista = [{ nome: 'Feijão', quantidade: 1, comprado: false }];
  assert.throws(() => criarItem('FEIJÃO', 3, lista), /já está na lista/);
});

test('remove apenas os itens comprados', () => {
  const itens = [
    { nome: 'Arroz', quantidade: 1, comprado: true },
    { nome: 'Feijão', quantidade: 2, comprado: false },
  ];
  assert.deepStrictEqual(removerComprados(itens), [itens[1]]);
});

test('remove todos quando todos foram comprados', () => {
  const itens = [{ nome: 'Arroz', quantidade: 1, comprado: true }];
  assert.deepStrictEqual(removerComprados(itens), []);
});
