const nomesBaratos = produtos
    .filter(produto => produto.preco <= 5)
    .map(produto => produto.nome);

console.log(nomesBaratos);