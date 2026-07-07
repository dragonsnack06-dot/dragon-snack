// =====================================
// DRAGON SNACK SYSTEM
// admin.js
// =====================================

const listaAdmin = document.getElementById("listaAdmin");
const totalProdutos = document.getElementById("totalProdutos");

// ================================
// Carregar Produtos
// ================================

function carregarAdmin(){

    totalProdutos.innerHTML =
    "Total de Produtos: " + produtos.length;

    listaAdmin.innerHTML = "";

    produtos.forEach(produto => {

        listaAdmin.innerHTML += `

        <div class="produto">

            <img src="${produto.imagem}" alt="${produto.nome}">

            <div class="info">

                <h3>${produto.nome}</h3>

                <p>R$ ${produto.preco.toFixed(2).replace(".",",")}</p>

                <small>${produto.categoria}</small>

            </div>

            <button onclick="editarProduto(${produto.id})">

                Editar

            </button>

            <button onclick="excluirProduto(${produto.id})">

                Excluir

            </button>

        </div>

        `;

    });

}

// ================================
// Editar Produto
// ================================

function editarProduto(id){

    alert("A edição será adicionada na próxima etapa.");

}

// ================================
// Excluir Produto
// ================================

function excluirProduto(id){

    alert("A exclusão será adicionada na próxima etapa.");

}

// ================================
// Inicializar
// ================================

document.addEventListener("DOMContentLoaded", function(){

    carregarAdmin();

});