function buscarProduto(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            const produto = produtos.find(produto => produto.id == id);
            resolve(produto);
        }, 300);
    });
}

async function executar() {
    const produto = await buscarProduto(2);
    console.log(produto);
}

executar();