// =====================================
// DRAGON SNACK SYSTEM
// script.js
// =====================================

// Elementos das categorias
const areaLanches = document.getElementById("lanches");
const areaBatatas = document.getElementById("batatas");
const areaBebidas = document.getElementById("bebidas");

// =====================================
// Criar Card do Produto
// =====================================

function criarCard(produto){

    return `

    <div class="produto">

        <img src="${produto.imagem}" alt="${produto.nome}">

        <div class="info">

            <h3>${produto.nome}</h3>

            <p>R$ ${produto.preco.toFixed(2).replace(".",",")}</p>

        </div>

        <button
        class="btnAdicionar"
        onclick="adicionar(${produto.id})">

        Adicionar

        </button>

    </div>

    `;

}

// =====================================
// Carregar Produtos
// =====================================

function carregarProdutos(){

    areaLanches.innerHTML="";
    areaBatatas.innerHTML="";
    areaBebidas.innerHTML="";

    produtos.forEach(produto=>{

        if(produto.categoria==="Lanches"){

            areaLanches.innerHTML+=criarCard(produto);

        }

        if(produto.categoria==="Batatas"){

            areaBatatas.innerHTML+=criarCard(produto);

        }

        if(produto.categoria==="Bebidas"){

            areaBebidas.innerHTML+=criarCard(produto);

        }

    });

}
// =====================================
// Inicialização do Sistema
// =====================================

function iniciarSistema(){

    carregarProdutos();

}

// =====================================
// Atualizar Cardápio
// =====================================

function atualizarCardapio(){

    carregarProdutos();

}

// =====================================
// Quando abrir o site
// =====================================

document.addEventListener("DOMContentLoaded", function(){

    iniciarSistema();

});