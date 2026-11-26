const listaCheckout = document.getElementById('lista-checkout');
const totalCheckout = document.getElementById('total-checkout');
const btnFinalizar = document.getElementById('btn-finalizar');
const formulario = document.getElementById('form-checkout');

const pagamento = document.querySelectorAll('input[name="pagamento"]');






console.log(pagamento);
console.log(pagamento.length);


const nome = document.getElementById('nome');
const email = document.getElementById('email');
const telefone = document.getElementById('telefone');
const rua = document.getElementById('rua');

const usuarioLogado = JSON.parse(localStorage.getItem(

    'usuarioLogado')
);

if (!usuarioLogado) {
    alert('Você precisa estar logado para finalizar uma compra.');
    window.location.href = 'login.html';
}



if (usuarioLogado) {
    nome.value = usuarioLogado.nome;
    email.value = usuarioLogado.email;
}

async function carregarDadosCliente() {

   

    const { data: { user }, error: erroUsuario } =
        await clienteSupabase.auth.getUser();

    if (erroUsuario || !user) {
        console.error('Não foi possível identificar o cliente:', erroUsuario);
        return;
    }

    const { data, error } = await clienteSupabase
        .from('clientes')
        .select('nome, email, telefone, endereco')
        .eq('user_id', user.id)
        .single();

    if (error) {
        console.error('Erro ao buscar dados do cliente:', error);
        return;
    }

    nome.value = data.nome || '';
    email.value = data.email || '';
    telefone.value = data.telefone || '';
    rua.value = data.endereco || '';
}

telefone.addEventListener('input', function(){
    let valor = telefone.value;
    valor = valor.replace(/\D/g, '');
    valor = valor.substring(0, 11);

    if (valor.length > 2) {
        valor = '(' + valor.substring(0, 2) + ') ' + valor.substring(2);
    }

    if (valor.length > 10) {
        valor = valor.substring(0, 10) + '-' + valor.substring(10);
    }

    telefone.value = valor;
});


const cep = document.getElementById('cep');

    cep.addEventListener('input', function(){
        let valor = cep.value;
        valor = valor.replace(/\D/g, '');   
        valor = valor.substring(0, 8);  
        
        if (valor.length > 5) {
            valor = valor.substring(0, 5) + '-' + valor.substring(5);
        }

        cep.value = valor;        
    });

    cep.addEventListener('blur', function(){
        let cepDigitado = cep.value.replace(/\D/g, '');

        if (cepDigitado.length !== 8) {
            return;
        }

        fetch(`https://viacep.com.br/ws/${cepDigitado}/json/`)
            .then(function(resposta) {
                return resposta.json();
            })
            .then(function(dados){
                rua.value = dados.logradouro;
                bairro.value = dados.bairro;
                cidade.value = dados.localidade;
                estado.value = dados.uf;
            });
    });



const numero = document.getElementById('numero');
const bairro = document.getElementById('bairro')
const cidade = document.getElementById('cidade');
const estado = document.getElementById('estado');

carregarDadosCliente();

let carrinho = [];

function atualizarCheckout(){

    listaCheckout.innerHTML = '';

    let total = 0;

    carrinho.forEach(function(produto){

        total += produto.preco * produto.quantidade;

        const item = document.createElement('div');

        item.classList.add('item-checkout');

        item.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">

            <div class="info-checkout">
                <h3>${produto.nome}</h3>
                <p>Quantidade: ${produto.quantidade}</p>
            </div>

            <span>
                R$ ${(produto.preco * produto.quantidade).toFixed(2).replace('.', ',')}
            </span>    
        `;
        listaCheckout.appendChild(item);
    });

    let valorFrete = 0;

    if (total > 0 && total < 150) {
        valorFrete = 10;
    }
    const valorTotal = total + valorFrete;

    totalCheckout.textContent = 'Total: R$ ' + valorTotal.toFixed(2).replace('.', ',');
};

function obterChaveCarrrinho() {
    const usuarioLogado = JSON.parse(
        localStorage.getItem('usuarioLogado')
    );
    if (!usuarioLogado) {
        return 'carrinho';
    }

    return 'carrinho_' + usuarioLogado.email;
}

const chaveCarrinho = obterChaveCarrrinho();
const carrinhoSalvo = localStorage.getItem(chaveCarrinho);

if (carrinhoSalvo) {

    carrinho = JSON.parse(carrinhoSalvo);

}else {
    carrinho = [];
}

atualizarCheckout();

if (carrinho.length === 0) {
    alert('Seu carrinho está vazio.')
    window.location.href = 'carrinho.html';
}



    btnFinalizar.addEventListener('click', async function() {
        
        if (
            nome.value.trim() === '' ||
            email.value.trim() === '' ||
            telefone.value.trim() === '' ||
            cep.value.trim() === '' ||
            rua.value.trim() === '' ||
            numero.value.trim() === '' ||
            bairro.value.trim() === '' ||
            cidade.value.trim() === '' ||
            estado.value.trim() === '' 
        ) {
            alert('Preencha todos os campos obrigatóros!');
            return;
        }

        const emailTexto = email.value.trim();
        const nomeTexto = nome.value.trim();

        const nomeValido = /^[A-Za-zÀ-ÿ\s]+$/.test(nomeTexto);
        if (!nomeValido) {
            alert('Digite um nome válido.');
            return;
        }

        if (nomeTexto.length < 3) {
            alert('O nome deve ter pelo menos 3 caracteres.');
            return;
        }


        const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTexto);
        if (!emailValido) {
            alert('Digite um e-mail válido.');
            return;
        }

        let pagamentoSelecionado = false;

        pagamento.forEach(function(opcao) {
            if (opcao.checked) {
                pagamentoSelecionado = true;
            }
        });


        const cepNumeros = cep.value.replace(/\D/g, '');

        if (cepNumeros.length !== 8) {
            alert('Digite um CEP válido.');
            return;
        }

        const telefoneNumero = telefone.value.replace(/\D/g, '');

        if (telefoneNumero.length !== 10 && telefoneNumero.length !== 11) {
            alert('Digite um telefone válido.');
            return;
        }

        if (/^(\d)\1+$/.test(telefoneNumero)) {
            alert('Digite um telefone válido.');
            return;
        }


        if (!pagamentoSelecionado) {
            alert('Selecione uma forma de pagamento!');

            return;
        }

const estoqueAtual = JSON.parse(
    localStorage.getItem('estoqueProdutos')
) || {};

for (const produto of carrinho) {
    if (estoqueAtual[produto.id] === undefined || 
        estoqueAtual[produto.id] < 0) {
            alert('Não foi possível confirmar o estoque do produto: ' + produto.nome);
            return;
    }     
}

let totalPedido = 0;

carrinho.forEach(function(produto) {
    totalPedido += produto.preco * produto.quantidade;
});


let fretePedido = 0;

if (totalPedido > 0 && totalPedido < 150) {
    fretePedido = 10;
}
totalPedido += fretePedido;

let formaPagamento = '';

pagamento.forEach(function(opcao){
    if (opcao.checked) {

        formaPagamento = opcao.value;
    }
});



const numeroPedido = Math.floor(Math.random() * 900000 + 100000);

const pedido = {

    numero:numeroPedido,

    data: new Date().toISOString(),

    cliente: {
        nome: nomeTexto,
        email: emailTexto,
        telefone: telefoneNumero
    },

    endereco: {
        cep: cepNumeros,
        rua: rua.value.trim(),
        numero: numero.value.trim(),
        bairro: bairro.value.trim(),
        cidade: cidade.value.trim(),
        estado: estado.value.trim()
    },

    produtos: carrinho,
    total: totalPedido,
    pagamento: formaPagamento
};

const usuarioLogado = JSON.parse(
  localStorage.getItem('usuarioLogado')  
);



const { data: {user}, error: erroAutenticacao } =
    await clienteSupabase.auth.getUser();
if (erroAutenticacao || !user) {
    alert('Sua sessão expirou. Entre novamente.');
    window.location.href = 'login.html';
    return;
}
btnFinalizar.disabled = true;
   


  

 const { data: resultadoPedido, error: erroPedido } =
    await clienteSupabase.rpc('registrar_pedido', {
        p_nome_cliente: nomeTexto,
        p_email_cliente: emailTexto,
        p_telefone_cliente: telefoneNumero,
        p_endereco_cliente:
    'CEP: ' + cepNumeros +
    ', Rua: ' + rua.value.trim() +
    ', Número: ' + numero.value.trim() +
    ', Bairro: ' + bairro.value.trim() +
    ', Cidade: ' + cidade.value.trim() +
    ', Estado: ' + estado.value.trim(),
        p_forma_pagamento: formaPagamento,
        p_itens: carrinho.map(function(produto) {
            return {
                id: produto.id,
                quantidade: produto.quantidade
            };
        })
    });

if (erroPedido) {
    console.error('Erro ao salvar pedido:', erroPedido);
    alert('Não foi possível registrar seu pedido. Tente novamente.');
    btnFinalizar.disabled = false;
    return;
}

// Atualizar o pedido com os dados confirmados pelo Supabase
pedido.numero = resultadoPedido.id;
pedido.data = resultadoPedido.created_at;
pedido.produtos = resultadoPedido.itens;
pedido.total = Number(resultadoPedido.total);

pedido.subtotal = Number(resultadoPedido.subtotal);
pedido.frete = Number(resultadoPedido.frete);
   

    






const chavePedidos = 'pedidos_' + usuarioLogado.email;

let pedidos = JSON.parse(
    localStorage.getItem(chavePedidos)

) || [];

pedidos.push(pedido);

localStorage.setItem(
    chavePedidos,
    JSON.stringify(pedidos)
);

localStorage.setItem(
    'pedidoAtual',
    JSON.stringify(pedido)
)




btnFinalizar.disabled = true;
btnFinalizar.textContent = 'Processando...';
      

        const chaveCarrinho = obterChaveCarrrinho();

        localStorage.removeItem(chaveCarrinho);

        carrinho = [];

      

        setTimeout(function() {
            window.location.href = 'confirmacao.html';
        }, 2000);
        
    });