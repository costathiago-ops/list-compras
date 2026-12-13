// main.js — PROCESSO PRINCIPAL da Lista de Compras

const { app, BrowserWindow, ipcMain, dialog, Menu } = require('electron');
const path = require('node:path');
const repositorio = require('./repositorio.js');
const service = require('./service.js');

function criarMenu(janela) {
  const modelo = [
    {
      label: 'Arquivo',
      submenu: [
        {
          label: 'Novo item',
          accelerator: 'CmdOrCtrl+N',
          click: () => janela.webContents.send('menu:novo-item'),
        },
        { type: 'separator' },
        { role: 'quit', label: 'Sair' },
      ],
    },
    {
      label: 'Lista',
      submenu: [
        {
          label: 'Limpar comprados',
          accelerator: 'CmdOrCtrl+Shift+L',
          click: () => janela.webContents.send('menu:limpar-comprados'),
        },
      ],
    },
    {
      label: 'Exibir',
      submenu: [
        { role: 'reload', label: 'Recarregar' },
        { role: 'toggleDevTools', label: 'Ferramentas do desenvolvedor' },
      ],
    },
    {
      label: 'Ajuda',
      submenu: [
        { label: 'Sobre', click: () => mostrarSobre(janela) },
      ],
    },
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(modelo));
}

async function mostrarSobre(janela) {
  await dialog.showMessageBox(janela, {
    type: 'info',
    title: 'Sobre',
    message: 'Lista de Compras',
    detail: 'Versão 1.0\nProgramação Desktop — IFMA Campus Grajaú',
  });
}

function criarJanela() {
  const janela = new BrowserWindow({
    width: 720,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  janela.loadFile(path.join(__dirname, 'src', 'index.html'));
  criarMenu(janela);
}

ipcMain.handle('compras:carregar', async () => {
  return repositorio.carregar();
});

ipcMain.handle('compras:salvar', async (evento, itens) => {
  await repositorio.salvar(itens);
});

ipcMain.handle('compras:adicionar', async (evento, nome, quantidade) => {
  const itens = await repositorio.carregar();
  try {
    const item = service.criarItem(nome, quantidade, itens);
    itens.push(item);
    await repositorio.salvar(itens);
    return { ok: true, itens };
  } catch (erro) {
    return { ok: false, mensagem: erro.message };
  }
});

ipcMain.handle('compras:limpar-comprados', async () => {
  const itens = service.removerComprados(await repositorio.carregar());
  await repositorio.salvar(itens);
  return itens;
});

app.whenReady().then(() => {
  console.log('[main] arquivo de dados:', repositorio.caminhoDoArquivo());
  criarJanela();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
