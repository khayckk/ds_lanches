const cardapio = [
    { id: 1, nome: "X-Salada", tipo: "Sanduíche", preco: 8.00 },
    { id: 2, nome: "X-Burguer", tipo: "Sanduíche", preco: 9.50 },
    { id: 3, nome: "Coca-Cola", tipo: "Bebida", preco: 10.00 },
    { id: 4, nome: "Fanta", tipo: "Bebida", preco: 6.99 },
    { id: 5, nome: "Brownie", tipo: "Sobremesa", preco: 10.50 },
]

let vitrine = document.getElementById("vitrine")
vitrine.innerHTML = ""

function filtrar(tipo) {
    cardapio.forEach(function (cardapio) {
        vitrine.innerHTML += `
    <div>
        <h1>Produto Nome:${cardapio.nome}</h1>
        <h1>Preço: ${cardapio.preco}</h1>
    </div>
    `
    });

}