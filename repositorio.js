// repositorio.js — leitura e gravação do compras.json

const fs = require('node:fs/promises');
const path = require('node:path');
const { app } = require('electron');

function caminhoDoArquivo() {
  return path.join(app.getPath('userData'), 'compras.json');
}

async function carregar() {
  try {
    const texto = await fs.readFile(caminhoDoArquivo(), 'utf-8');
    return JSON.parse(texto);
  } catch (erro) {
    if (erro.code === 'ENOENT') {
      return [];
    }
    throw erro;
  }
}

async function salvar(itens) {
  const texto = JSON.stringify(itens, null, 2);
  await fs.writeFile(caminhoDoArquivo(), texto, 'utf-8');
}

module.exports = { carregar, salvar, caminhoDoArquivo };
