const database = require('./db')
const Produto = require('./produto')
const { criarProduto } =  require('./util/produtoUtils.js');

(async () => {

    await database.sync();

    const prodTemp = criarProduto('Gabinete',130,'Gabinete com leds')

    console.log(prodTemp)

    const novoProduto = await Produto.create({
        nome: prodTemp.nome,
        preco: prodTemp.preco,
        descricao:prodTemp.descricao
    })


    
    
})();

