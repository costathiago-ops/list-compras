// script.js — a tela da Lista de Compras
// A tela envia as decisões de negócio ao processo principal.

let itens = [];

const campoNome = document.getElementById('campo-nome');
const campoQuantidade = document.getElementById('campo-quantidade');
const botaoAdicionar = document.getElementById('botao-adicionar');
const lista = document.getElementById('lista');
const status = document.getElementById('status');
const mensagem = document.getElementById('mensagem');

function renderizar() {
  lista.innerHTML = '';

  if (itens.length === 0) {
    const vazio = document.createElement('li');
    vazio.className = 'vazio';
    vazio.textContent = 'A lista está vazia.';
    lista.appendChild(vazio);
  }

  let comprados = 0;
  for (const item of itens) {
    lista.appendChild(criarLinha(item));
    if (item.comprado) {
      comprados++;
    }
  }

  status.textContent = `${itens.length} itens · ${comprados} comprados`;
}

function criarLinha(item) {
  const linha = document.createElement('li');
  linha.className = 'item';

  const check = document.createElement('input');
  check.type = 'checkbox';
  check.checked = item.comprado;
  check.addEventListener('change', () => onMarcar(item, check.checked));

  const nome = document.createElement('span');
  nome.className = 'nome';
  nome.textContent = item.nome;
  if (item.comprado) {
    nome.classList.add('comprado');
  }

  const quantidade = document.createElement('span');
  quantidade.className = 'quantidade';
  quantidade.textContent = `x${item.quantidade}`;

  const excluir = document.createElement('button');
  excluir.textContent = '✕';
  excluir.className = 'botao-excluir';
  excluir.addEventListener('click', () => onExcluir(item));

  linha.append(check, nome, quantidade, excluir);
  return linha;
}

function mostrarMensagem(texto, ehErro) {
  mensagem.textContent = texto;
  mensagem.className = ehErro ? 'mensagem erro' : 'mensagem';
}

async function salvar() {
  await window.api.salvarItens(itens);
}

async function onMarcar(item, marcado) {
  item.comprado = marcado;
  renderizar();
  await salvar();
}

async function onExcluir(item) {
  itens.splice(itens.indexOf(item), 1);
  renderizar();
  await salvar();
}

async function onAdicionar() {
  const nome = campoNome.value;
  const quantidade = Number(campoQuantidade.value);
  const resultado = await window.api.adicionarItem(nome, quantidade);
  if (!resultado.ok) {
    mostrarMensagem(resultado.mensagem, true);
    return;
  }

  itens = resultado.itens;
  campoNome.value = '';
  campoQuantidade.value = 1;
  mostrarMensagem('', false);
  renderizar();
  await salvar();
}

function onNovoItem() {
  campoNome.focus();
}

async function onLimparComprados() {
  itens = await window.api.limparComprados();
  renderizar();
  await salvar();
}

async function iniciar() {
  itens = await window.api.carregarItens();
  renderizar();
}

botaoAdicionar.addEventListener('click', onAdicionar);
campoNome.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    onAdicionar();
  }
});

window.api.aoPedirNovoItem(onNovoItem);
window.api.aoPedirLimparComprados(onLimparComprados);

iniciar();
