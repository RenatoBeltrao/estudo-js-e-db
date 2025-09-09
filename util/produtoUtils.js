// Define a função que você quer exportar
function criarProduto(nome, preco, descricao) {
  return {
    nome: nome,
    preco: preco,
    descricao: descricao
  };
}

// Usa 'module.exports' para exportar a função.
// Coloque a função dentro de um objeto para que ela possa ser "desestruturada"
// no arquivo que a está importando (com `{ criarProduto }`).
module.exports = {
  criarProduto
};