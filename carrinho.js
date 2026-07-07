// =====================================
// DRAGON SNACK SYSTEM
// carrinho.js
// =====================================

let carrinho = [];

// Adiciona um produto
function adicionar(id){

    const produto = produtos.find(p => p.id === id);

    if(!produto){
        return;
    }

    const existe = carrinho.find(item => item.id === id);

    if(existe){

        existe.quantidade++;

    }else{

        carrinho.push({

            id:produto.id,
            nome:produto.nome,
            preco:produto.preco,
            quantidade:1

        });

    }

    atualizarCarrinho();

}

// Atualiza contador
function atualizarCarrinho(){

    const contador =
    document.getElementById("contador");

    let quantidade = 0;

    carrinho.forEach(item=>{

        quantidade += item.quantidade;

    });

    contador.innerText = quantidade;

}
// =====================================
// Listar Carrinho
// =====================================

function abrirCarrinho(){

    const modal =
    document.getElementById("modal");

    const lista =
    document.getElementById("listaCarrinho");

    const totalPedido =
    document.getElementById("totalPedido");

    lista.innerHTML="";

    let total=0;

    carrinho.forEach(item=>{

        total += item.preco * item.quantidade;

        lista.innerHTML += `

        <div class="itemCarrinho">

            <h3>${item.nome}</h3>

            <p>

            R$ ${item.preco.toFixed(2).replace(".",",")}

            </p>

            <div class="controle">

                <button onclick="diminuir(${item.id})">

                -

                </button>

                <span>

                ${item.quantidade}

                </span>

                <button onclick="aumentar(${item.id})">

                +

                </button>

            </div>

        </div>

        `;

    });

    totalPedido.innerHTML =
    "Total: R$ " +
    total.toFixed(2).replace(".",",");

    modal.style.display="flex";

}

// =====================================
// Aumentar Quantidade
// =====================================

function aumentar(id){

    const item =
    carrinho.find(p=>p.id===id);

    if(item){

        item.quantidade++;

    }

    atualizarCarrinho();

    abrirCarrinho();

}

// =====================================
// Diminuir Quantidade
// =====================================

function diminuir(id){

    const item =
    carrinho.find(p=>p.id===id);

    if(!item) return;

    item.quantidade--;

    if(item.quantidade<=0){

        carrinho =
        carrinho.filter(p=>p.id!==id);

    }

    atualizarCarrinho();

    abrirCarrinho();

}
// =====================================
// Fechar Carrinho
// =====================================

function fecharCarrinho(){

    document.getElementById("modal").style.display="none";

}

// =====================================
// Enviar Pedido
// =====================================

function enviarPedido(){

    if(carrinho.length===0){

        alert("Seu carrinho está vazio.");

        return;

    }

    const nome=document.getElementById("nome").value.trim();
    const telefone=document.getElementById("telefone").value.trim();
    const endereco=document.getElementById("endereco").value.trim();
    const bairro=document.getElementById("bairro").value.trim();
    const pagamento=document.getElementById("pagamento").value;
    const observacao=document.getElementById("observacao").value.trim();

    if(nome=="" || endereco==""){

        alert("Preencha pelo menos Nome e Endereço.");

        return;

    }

    let mensagem="🍔 *DRAGON SNACK*%0A%0A";

    mensagem+="👤 Nome: "+nome+"%0A";

    if(telefone!="")
        mensagem+="📞 WhatsApp: "+telefone+"%0A";

    mensagem+="📍 Endereço: "+endereco+"%0A";
    mensagem+="🏘️ Bairro: "+bairro+"%0A";
    mensagem+="💳 Pagamento: "+pagamento+"%0A";

    if(observacao!="")
        mensagem+="📝 Observação: "+observacao+"%0A";

    mensagem+="%0A*PEDIDO*%0A";

    let total=0;

    carrinho.forEach(item=>{

        mensagem+="• "+item.quantidade+"x "+item.nome+
        " - R$ "+(item.preco*item.quantidade).toFixed(2).replace(".",",")+"%0A";

        total+=item.preco*item.quantidade;

    });

    mensagem+="%0A💰 *TOTAL: R$ "+total.toFixed(2).replace(".",",")+"*";

  window.location.href =
"https://wa.me/5592994560063?text=" + mensagem;
  

}

// =====================================
// Eventos
// =====================================

document.getElementById("btnCarrinho")
.onclick=abrirCarrinho;

document.getElementById("fecharModal")
.onclick=fecharCarrinho;

document.getElementById("enviarPedido")
.onclick=enviarPedido;