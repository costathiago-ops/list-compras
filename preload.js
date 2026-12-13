// preload.js — a ponte entre a tela e o processo principal

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  carregarItens: () => ipcRenderer.invoke('compras:carregar'),
  salvarItens: (itens) => ipcRenderer.invoke('compras:salvar', itens),
  adicionarItem: (nome, quantidade) => ipcRenderer.invoke('compras:adicionar', nome, quantidade),
  limparComprados: () => ipcRenderer.invoke('compras:limpar-comprados'),

  aoPedirNovoItem: (funcao) => ipcRenderer.on('menu:novo-item', () => funcao()),
  aoPedirLimparComprados: (funcao) => ipcRenderer.on('menu:limpar-comprados', () => funcao()),
});
