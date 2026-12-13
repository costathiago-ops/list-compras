function criarItem(nome, quantidade, itens) {
  const nomeLimpo = String(nome ?? '').trim();
  if (!nomeLimpo) {
    throw new Error('Digite o nome do item.');
  }

  if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 99) {
    throw new Error('A quantidade deve ser um número inteiro de 1 a 99.');
  }

  const nomeNormalizado = nomeLimpo.toLocaleLowerCase('pt-BR');
  if (itens.some((item) => item.nome.trim().toLocaleLowerCase('pt-BR') === nomeNormalizado)) {
    throw new Error('Esse item já está na lista.');
  }

  return { nome: nomeLimpo, quantidade, comprado: false };
}

function removerComprados(itens) {
  return itens.filter((item) => !item.comprado);
}

module.exports = { criarItem, removerComprados };
