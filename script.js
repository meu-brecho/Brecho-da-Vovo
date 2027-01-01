alert('site em construção');
//=======================================================
//ELEMENTOS DA PAGINA
//=========================================================
const modal = document.querySelector('.modal');
let botoesDetalhes = document.querySelectorAll('.btn-detalhes');
const botaoFechar = document.querySelector('.fechar');

const emailNewsletter = document.getElementById('email-newsletter');
const btnNewsletter = document.getElementById('btn-newsletter');

btnNewsletter.addEventListener('click', function() {
    const email = emailNewsletter.value.trim();

    if (email === '') {
        alert('Digite seu e-mail.');
        return;
    }

    if (!email.includes('@')) {
        alert('Digite um e-mail válido.');
        return;
    };

    if (!email.includes('.')) {
        alert('Digite um e-mail válido.');
        return;
    }

    if (email.startsWith('@') || email.endsWith('@') || email.startsWith('.') || email.endsWith('.')) {
       alert('Digite um e-mail válido.');
        return;
    }

    if (email.indexOf('@') !== email.lastIndexOf('@')) {
        alert('Digite um e-mail válido.');
        return;
    }

    if (email.indexOf('@') === 0 || email.indexOf('@') === email.length - 1) {
        alert('Digite um e-mail válido.')
        return;
    }
    
    if (email.indexOf('.') === email.indexOf('@') + 1) {
        alert('Digite um e-mail válido');
        return;
    }

    if (email.indexOf('.') === email.indexOf('@') - 1) {
        alert('Digite um e-mail válido.');
        return;
    }

    if (email.includes('..')) {
        alert('Digite um e-mail válido.');
        return;
    }

    if (email.indexOf('@') < 1) {
        alert('Digite um e-mail válido.');
        return;
    }

    let inscritos = JSON.parse(localStorage.getItem('inscritosNewsletter')) || [];

    if (inscritos.includes(email)) {
        alert('Este e-mail já está cadastrado.');
        return;
    }

    inscritos.push(email);

    localStorage.setItem('inscritosNewsletter', JSON.stringify(inscritos));
    alert('E-mail cadastrado com sucesso!');

});




const listaCarrinho = document.getElementById('lista-carrinho');
const totalCarrinho = document.querySelector('.total');

let botoesComprar = document.querySelectorAll('.btn-comprar');


const pesquisa = document.getElementById('pesquisa');
let produtos = document.querySelectorAll('.produto');

const filtroCategoria = document.getElementById('filtro-categoria');
const filtroTamanho = document.getElementById('filtro-tamanho');
const filtroPreco = document.getElementById('filtro-preco');
const botaoFiltrar = document.querySelector('.btn-filtrar');
const mensagemProdutos = document.getElementById('mensagem-produtos');

botaoFiltrar.addEventListener('click', function() {
    
    const categoriaEscolhida = filtroCategoria.value;
    const tamanhoEscolhido = filtroTamanho.value;
    const tamanhoEscolhidoTexto = tamanhoEscolhido.toLowerCase();  
    const precoEscolhido = filtroPreco.value;

    let filtroPrecoAtivo;

    if (precoEscolhido === ''){
        filtroPrecoAtivo = false;
    } else {
        filtroPrecoAtivo = true;
    }

    console.log('Filtro de preço ativo:', filtroPrecoAtivo);

     
    console.log('Categori:', categoriaEscolhida);
    console.log('Tamanho:', tamanhoEscolhido);
    console.log('Tamanho escolhido em texto:', tamanhoEscolhidoTexto);
    console.log('Preço:', precoEscolhido);


    let quantidadeEncontrada = 0;

    produtos.forEach(function(produto) {
        console.log('Analizando produto:', produto.querySelector('h2').textContent);

        const categoriaProduto = produto.dataset.categoria;

        console.log('Categoria do produto:', categoriaProduto);

        const categoriaEncontrada = categoriaEscolhida === '' || categoriaProduto === categoriaEscolhida; 

        console.log('Categoria encontrada:', categoriaEncontrada);
        

        const informacaoTamanho = produto.querySelector('p:last-of-type').textContent;

        console.log('Informação do tamanho:', informacaoTamanho);

        const textoTamanho = informacaoTamanho.toLowerCase();

        console.log('Texto do tamanho:', textoTamanho);

        const tamanhoEncontrado = tamanhoEscolhidoTexto === '' || textoTamanho.includes(tamanhoEscolhidoTexto);

        console.log('Tamanho encontrado:', tamanhoEncontrado);

        const precoProduto = produto.querySelector('.preco').textContent;

        const valorProduto = Number(precoProduto.replace('R$', '').replace(',', '.'));

        const precoEncontrado = precoEscolhido === ''
        ? true
        : precoEscolhido === '100+'
            ? valorProduto > 100
            : valorProduto <= Number(precoEscolhido);


        console.log('preço escolhido:', precoEscolhido);

        console.log('Preco encontrado:', precoEncontrado);

        console.log('Valor do produto:', valorProduto);

        console.log('Preco do produto:', precoProduto);

        

        let produtoEncontrado;

        if (filtroPrecoAtivo) {
            produtoEncontrado = categoriaEncontrada && tamanhoEncontrado && precoEncontrado;
        } else {
            produtoEncontrado = categoriaEncontrada && tamanhoEncontrado;
        }

        console.log('Produto encontrado:', produtoEncontrado);

        if (!produtoEncontrado) {
            produto.style.display = 'none';
        } else {
            produto.style.display = '';

            quantidadeEncontrada++;
        }
       
    });

    if (quantidadeEncontrada === 0) {
        mensagemProdutos.style.display = 'block';
    } else {
        mensagemProdutos.style.display = 'none';
    }

});



function filtrarPorCategoria(categoria) {
    produtos.forEach(function(produto) {
        const categoriaProduto = produto.dataset.categoria;

        console.log('Produto:', produto);
        console.log('Categoria do produto:', categoriaProduto);
        console.log('Categoria escolhida:', categoria);

        if (categoriaProduto === categoria) {
            produto.style.display = '';
        } else {
            produto.style.display = 'none';
        }
    });
};


function mostrarTodosProdutos() {

    produtos.forEach(function(produto) {
        produto.style.display = '';
    });
}

const categorias = document.querySelectorAll('.categoria');

categorias.forEach(function(categoria) {

    categoria.addEventListener('click', function() {
        
        const nomeCategoria = categoria.dataset.categoria;

        console.log('Categoria clicada:', nomeCategoria);

        filtrarPorCategoria(nomeCategoria);

        const secaoProdutos = document.getElementById('produtos');

        secaoProdutos.scrollIntoView({
            behavior: 'smooth'
        });
      
    });

});





const menuMasculino = document.getElementById('menu-masculino');

console.log(menuMasculino);

menuMasculino.addEventListener('click', function(event) {

 console.log('Clique no Masculino');

    event.preventDefault();

    filtrarPorCategoria('Masculino');

    const secaoProdutos = document.getElementById('produtos');

    secaoProdutos.scrollIntoView({
        behavior: 'smooth'
    });

});





const menuFeminino = document.getElementById('menu-feminino');

console.log(menuFeminino);

menuFeminino.addEventListener('click', function(event) {
    console.log('Clique no Feminino');

    event.preventDefault();

    filtrarPorCategoria('Feminino');

    const secaoProdutos = document.getElementById('produtos');

    secaoProdutos.scrollIntoView({
        behavior: 'smooth'
    })
});



const menuInicio = document.getElementById('menu-inicio');

console.log(menuInicio);

menuInicio.addEventListener('click', function(event) {

    console.log('Clique no inicio');

    event.preventDefault();

    mostrarTodosProdutos();

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
    
});





const menuInfantil = document.getElementById('menu-infantil');

console.log(menuInfantil);

menuInfantil.addEventListener('click', function(event) {

    console.log('Clique no Infantil');

    event.preventDefault();

    filtrarPorCategoria('Infantil');

    const secaoProdutos = document.getElementById('produtos');

    secaoProdutos.scrollIntoView({
        behavior: 'smooth'
    });

});




const menuPromocoes = document.getElementById('menu-promocoes');

console.log(menuPromocoes);

menuPromocoes.addEventListener('click', function(event) {

    console.log('Clique em Promoçôes');

    event.preventDefault();

    produtos.forEach(function(produto) {

        const promocao = produto.querySelector('.badge');

        if (promocao) {
            produto.style.display = '';
        } else {
            produto.style.display = 'none';
        }
    });

    const secaoProdutos = document.getElementById('produtos');

    secaoProdutos.scrollIntoView({
        behavior: 'smooth'
    });

});


const menuContato = document.getElementById('menu-contato');

console.log(menuContato);

menuContato.addEventListener('click', function(event) {

    console.log('Clique em Contato');

    event.preventDefault();

    const contato = document.getElementById('contato');

    contato.scrollIntoView({
        behavior: 'smooth'
    });

});



const slides = document.querySelectorAll('.slide');
const contador = document.getElementById('contador-carrinho');

//======================================================================================
//VARIÁVEIS
//======================================================================================
let carrinho = [];
let total = 0;
let index = 0;


//=======================================================================================
//PESQUISA DE produtos
//=======================================================================================
 //  Código de pesquisa
 
 let produtoEncontradoNaBusca = false;

pesquisa.addEventListener('keyup', function(){

    const termoPesquisa = pesquisa.value.toLowerCase();  
    
    produtoEncontradoNaBusca = false;

    produtos.forEach(function(produto){

        const nomeProduto = produto.querySelector('h2').textContent.toLowerCase();
        const descricaoProduto = produto.querySelector('p:not(.preco)').textContent.toLowerCase();
        
        console.log(nomeProduto, termoPesquisa);      

        if (nomeProduto.includes(termoPesquisa) || descricaoProduto.includes(termoPesquisa)) {

            console.log("Mostrar:", nomeProduto);

            produto.style.display = '';

            if (!produtoEncontradoNaBusca) {

                produto.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
            produtoEncontradoNaBusca = true;
            }           

        }else {
            produto.style.display = 'none';
        }        

    });

});

//==============================================================================================
//BOTÕES COMPRAR
//==============================================================================================


function configurarBotoesComprar() {

    botoesComprar.forEach(function(botaoComprar) {

        botaoComprar.addEventListener('click', function(event) {

            event.preventDefault();

            if (!verificarLogin()) {
                alert('Você precisa estar logado para adicionar produtos ao carrinho');
                window.location.href = 'login.html';
                return;
            }

            const produto = botaoComprar.closest('.produto');
            const idProduto = produto.dataset.id;

            const quantidadeEstoque = Number(
                produto.querySelector('.estoque span').textContent
            );

            const nome = produto.querySelector('h2').textContent;
            const preco = produto.querySelector('.preco').textContent;
            const imagem = produto.querySelector('img').src;

            const valor = Number(preco.replace('R$', '').replace(',', '.'));

            const produtoExistente = carrinho.find(function(item) {
                return item.id == idProduto;
            });

            const quantidadeNoCarrinho = produtoExistente
                ? produtoExistente.quantidade
                : 0;

            if (quantidadeEstoque <= 0 ||
                quantidadeNoCarrinho >= quantidadeEstoque) {
                alert('Quantidade disponível em estoque insuficiente!');
                return;
            }

            if (produtoExistente) {
                produtoExistente.quantidade++;
            } else {
                carrinho.push({
                    id: idProduto,
                    nome: nome,
                    preco: valor,
                    quantidade: 1,
                    imagem: imagem
                });
            }

            salvarCarrinho();
            atualizarCarrinho();

            alert('Produto adicionado ao carrinho');

        });

    });
}

       

//=============================================================================================
//MODAL DOS PRODUTOS
//================================================================================================


const botaoComprarModal = document.querySelector('.btn-comprar-modal');

let produtoSelecionadoModal = null;

botaoComprarModal.addEventListener('click', function() {

    if (!produtoSelecionadoModal) {
        return;
    }

    if (!verificarLogin()) {
        alert('Você precisa estar logado para adicionar produtos ao carrinho.');
        window.location.href = 'login.html';
        return;
    }

    const idProduto = produtoSelecionadoModal.dataset.id;

    const quantidadeEstoque = Number(
        produtoSelecionadoModal.querySelector('.estoque span').textContent
    );

    const nome = produtoSelecionadoModal.querySelector('h2').textContent;
    const preco = produtoSelecionadoModal.querySelector('.preco').textContent;
    const imagem = produtoSelecionadoModal.querySelector('img').src;

    const valor = Number(preco.replace('R$', '').replace(',', '.'));

    const produtoExistente = carrinho.find(function(item) {
        return item.id == idProduto;
    });

    const quantidadeNoCarrinho = produtoExistente
        ? produtoExistente.quantidade
        : 0;

    if (quantidadeEstoque <= 0 ||
        quantidadeNoCarrinho >= quantidadeEstoque) {
        alert('Quantidade disponível em estoque insuficiente!');
        return;
    }

    if (produtoExistente) {
        produtoExistente.quantidade++;
    } else {
        carrinho.push({
            id: idProduto,
            nome: nome,
            preco: valor,
            quantidade: 1,
            imagem: imagem
        });
    }

    salvarCarrinho();
    atualizarCarrinho();

    modal.style.display = 'none';

    alert('Produto adicionado ao carrinho');

});


botoesDetalhes.forEach(function(botao) {

    botao.addEventListener('click', function() {        
        
        const produto = botao.closest('.produto');
        produtoSelecionadoModal = produto;
        const nome = produto.querySelector('h2').textContent;
        const imagem = produto.querySelector('img').src;
        const preco = produto.querySelector('.preco').textContent;
        const descricao = produto.querySelector('p:last-of-type').textContent;             

        modal.querySelector('.modal-nome').textContent = nome;
        modal.querySelector('.modal-img').src = imagem;
        modal.querySelector('.modal-preco').textContent = preco;
        modal.querySelector('.modal-descricao').textContent = descricao;

        // Verificar o estoque do produto selecionado
    const quantidadeEstoque = Number(
        produto.querySelector('.estoque span').textContent
    );

    // Atualizar o botão de compra do modal
    if (quantidadeEstoque > 0) {
        botaoComprarModal.textContent = 'Comprar';
        botaoComprarModal.disabled = false;
    } else {
        botaoComprarModal.textContent = 'Produto esgotado';
        botaoComprarModal.disabled = true;
    }
        

        modal.style.display = 'flex';        

    });
});

botaoFechar.addEventListener('click', function() {
    modal.style.display = 'none';
});

modal.addEventListener('click', function(event){
    if(event.target === modal) {
        modal.style.display = 'none';
    }
});


//==================================================================================================
//BANNER AUTOMÁTICO
//===================================================================================================

function trocarBanner() {
    slides[index].classList.remove('ativo');    

    index++;

    if (index >= slides.length) {
        index = 0;
    }

    slides[index].classList.add('ativo');    
}
setInterval(trocarBanner, 3000);

//==========================================================================================
//FUNÇÕES DO CARRINHO
//=======================================================================================

function atualizarCarrinho() {

      console.log("Entrou em atualizarCarrinho"); 

        total = 0;

        listaCarrinho.innerHTML = '';   

        carrinho.forEach(function(produto){

            total += produto.preco * produto.quantidade;

            console.log("Criando item");

            const itemCarrinho = document.createElement('li');

        itemCarrinho.innerHTML = `
            ${produto.nome} - R$ ${produto.preco.toFixed(2).replace('.', ',')}

            <button class="btn-menos">-</button>

            <strong class="quantidade">x${produto.quantidade}</strong>

            <button class="btn-mais">+</button>        
        `;

        const botaoMais = itemCarrinho.querySelector('.btn-mais');
        const botaoMenos = itemCarrinho.querySelector('.btn-menos');

        
botaoMais.addEventListener('click', function() {

    const idProduto = produto.id;

    // Localizar o cartão do produto na página
    const cartaoProduto = document.querySelector(
        '.produto[data-id="' + idProduto + '"]'
    );

    // Consultar a quantidade disponível no Supabase
    const quantidadeEstoque = cartaoProduto
        ? Number(cartaoProduto.querySelector('.estoque span').textContent)
        : 0;

    // Verificar se ainda existe estoque disponível
    if (produto.quantidade >= quantidadeEstoque) {
        alert('Quantidade disponível em estoque insuficiente!');
        return;
    }

    // Aumentar a quantidade somente no carrinho
    produto.quantidade++;

    // Salvar e atualizar o carrinho
    salvarCarrinho();
    atualizarCarrinho();

});


        
botaoMenos.addEventListener('click', function() {

    // Verificar se a quantidade é maior que 1
    if (produto.quantidade > 1) {

        // Diminuir uma unidade no carrinho
        produto.quantidade--;

    } else {

        // Localizar o produto dentro do carrinho
        const indice = carrinho.indexOf(produto);

        // Remover o produto do carrinho
        carrinho.splice(indice, 1);
    }

    // Salvar e atualizar o carrinho
    salvarCarrinho();
    atualizarCarrinho();

});


        
        const botaoRemover = document.createElement('button');
        botaoRemover.textContent = 'Remover';
        botaoRemover.classList.add('btn-remover');

        
        itemCarrinho.appendChild(botaoRemover);

        
    botaoRemover.addEventListener('click', function() {

        // Localizar o produto dentro do carrinho
        const indice = carrinho.indexOf(produto);

        // Remover o produto do carrinho
        carrinho.splice(indice, 1);

        // Salvar e atualizar o carrinho
        salvarCarrinho();
        atualizarCarrinho();

    });


    
        listaCarrinho.appendChild(itemCarrinho);
        });
        totalCarrinho.textContent = 'Total: R$ ' + total.toFixed(2).replace('.', ',');

        atualizarContadorCarrinho();
};

function obterChaveCarrinho() {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));

    if (!usuarioLogado) {
        return 'carrinho';
    }
    return 'carrinho_' + usuarioLogado.email;
}


function salvarCarrinho() {
    const ChaveCarrinho = obterChaveCarrinho();

    localStorage.setItem(ChaveCarrinho, JSON.stringify(carrinho));
};


function carregarCarrinho() {
    const ChaveCarrinho = obterChaveCarrinho();

    const carrinhoSalvo = localStorage.getItem(ChaveCarrinho);

        if (carrinhoSalvo) {
            carrinho = JSON.parse(carrinhoSalvo);
        } else {
            carrinho = [];
        }
        atualizarCarrinho();
};


function atualizarContadorCarrinho() {

    
    let quantidadeTotal = 0;

    carrinho.forEach(function(produto){
        quantidadeTotal += produto.quantidade;
    });

    contador.textContent = quantidadeTotal;
};

carregarCarrinho();

window.addEventListener('pageshow', function(){
    carregarCarrinho();
});


const usuarioArea = document.getElementById('usuario-area');

const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));

if (usuarioLogado) {
    usuarioArea.innerHTML = `
    <span>Olá, ${usuarioLogado.nome}!</span>
    <button id="btn-sair">Sair</button>

    `;

    const btnSair = document.getElementById('btn-sair');

    btnSair.addEventListener('click', async function(){

    // Encerrar a sessão no Supabase
    const { error } = await clienteSupabase.auth.signOut();

    // Verificar se ocorreu algum erro
    if (error) {
        console.error('Erro ao sair:', error);
        alert('Não foi possível sair da conta. Tente novamente.');
        return;
    }

    // Apagar os dados locais do usuário
    localStorage.removeItem('usuarioLogado');

    // Atualizar a página
    window.location.reload();

});

}
   

function verificarLogin() {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));

    if (!usuarioLogado) {
        return false;
    }

    return true;
};

if (verificarLogin()) {
    console.log('Usuário esta logado.');
}else {
    console.log('Nenhum usuário esta logado.')
}
//-----------------------------------------------
//Campo opinia Cliente//
//---------------------------------------------
const nomeDepoimento = document.getElementById('nome-depoimento');
const opiniaoDepoimento = document.getElementById('opiniao-depoimento');
const btnEnviarDepoimento = document.getElementById('btn-enviar-depoimento');

const caixaDepoimentos = document.querySelector('.depoimentos-box');

let depoimentos = [];

const depoimentosSalvos = localStorage.getItem('depoimentos')

if (depoimentosSalvos) {
        depoimentos = JSON.parse(depoimentosSalvos);

        depoimentos.forEach(function(depoimento) {
            const novoDepoimento = document.createElement('div');
            novoDepoimento.classList.add('depoimento-item');

            const estrelas = document.createElement('div');
            estrelas.classList.add('estrelas');
            estrelas.textContent = '★★★★★';

            const textoOpiniao = document.createElement('p'); 
            textoOpiniao.textContent = depoimento.opiniao;

            const nomeCliente = document.createElement('h4');
            nomeCliente.textContent = '- ' + depoimento.nome;

            novoDepoimento.appendChild(estrelas);
            novoDepoimento.appendChild(textoOpiniao);
            novoDepoimento.appendChild(nomeCliente);

            caixaDepoimentos.appendChild(novoDepoimento);
            
        });
}  



btnEnviarDepoimento.addEventListener('click', function() {
    if (nomeDepoimento.value.trim() === '') {
        alert('Digite seu nome.');
        return;
    }

    if (opiniaoDepoimento.value.trim() === '') {
        alert('Digite sua opinião.');
        return;
    }

    const nome = nomeDepoimento.value.trim();
    const opiniao = opiniaoDepoimento.value.trim();

    depoimentos.push({
        nome: nome,
        opiniao: opiniao
    });
    
    localStorage.setItem('depoimentos', JSON.stringify(depoimentos));

    console.log(nome);
    console.log(opiniao);

    const novoDepoimento = document.createElement('div');
    novoDepoimento.classList.add('depoimento-item');

    const estrelas = document.createElement('div');
    estrelas.classList.add('estrelas');
    estrelas.textContent = '★★★★★';

    const textoOpiniao = document.createElement('p');
    textoOpiniao.textContent = opiniao;

    const nomeCliente = document.createElement('h4');
    nomeCliente.textContent = '- ' + nome;

    novoDepoimento.appendChild(estrelas);    
    novoDepoimento.appendChild(textoOpiniao);
    novoDepoimento.appendChild(nomeCliente);
    caixaDepoimentos.appendChild(novoDepoimento);

    nomeDepoimento.value = '';
    opiniaoDepoimento.value = '';
    
});


const botoesDestaque = document.querySelectorAll('.btn-destaque');
botoesDestaque.forEach(function(botao) {
    botao.addEventListener('click', function() {
        const idProduto = botao.dataset.id;

        const produto = document.querySelector(`.produto[data-id="${idProduto}"]`);
        produto.querySelector('.btn-detalhes').click();
    });

});




const entregaGarantida = document.getElementById('entrega-garantida');
entregaGarantida.addEventListener('click', function() {
    const infoEntrega = entregaGarantida.querySelector('.info-entrega');
    
    if (infoEntrega.style.display === 'none') {
        infoEntrega.style.display = 'block';
    } else {
        infoEntrega.style.display = 'none';
    }
});


const trocaFacil = document.getElementById('troca-facil');
trocaFacil.addEventListener('click', function() {
    const infoTroca = trocaFacil.querySelector('.info-troca');

    if (infoTroca.style.display === 'none') {
        infoTroca.style.display = 'block';
    } else {
        infoTroca.style.display = 'none';
    }
});

const suporte = document.getElementById('suporte');
suporte.addEventListener('click', function() {
    const infoSuporte = suporte.querySelector('.info-suporte');

    if (infoSuporte.style.display === 'none') {
        infoSuporte.style.display = 'block';
    } else {
        infoSuporte.style.display = 'none';
    }
});

const compraSegura = document.querySelector('#compra-segura');
compraSegura.addEventListener('click', function() {
    const infoSeguranca = compraSegura.querySelector('.info-seguranca');
    infoSeguranca.classList.toggle('ativo');
});



const pagamentoCartao = document.getElementById('pagamento-cartao');
const infoCartao = document.getElementById('info-cartao');

pagamentoCartao.addEventListener('click', function() {
    alert('pagamento com cartão de credito selecionado');

    infoCartao.textContent = 'Aceitamos cartões de crédito.';
    if (infoCartao.style.display === 'none') {
        infoCartao.style.display = 'block';
    } else {
        infoCartao.style.display = 'none';
    }
});

const pagamentoPix = document.getElementById('pagamento-pix');
const infoPix = document.getElementById('info-pix');

pagamentoPix.addEventListener('click', function() {
    alert('Pagamento com Pix selecionado');

    infoPix.textContent = 'Aceitamos pagamentos via pix.';

    if (infoPix.style.display === 'none') {
        infoPix.style.display = 'block';
    } else {
        infoPix.style.display = 'none';
    }
});

const pagamentoBoleto = document.getElementById('pagamento-boleto');
const infoBoleto = document.getElementById('info-boleto');

pagamentoBoleto.addEventListener('click', function() {
    alert('Pagamento com Boleto bancário selecionado');

    infoBoleto.textContent = 'Você pode pagar se pedido usando boleto bancário.';
    
    if (infoBoleto.style.display === 'none') {
        infoBoleto.style.display = 'block';
    } else {
        infoBoleto.style.display = 'none';
    }
});











const entregaBrasil = document.getElementById('entrega-brasil');
const infoEntregaBrasil = document.getElementById('info-entrega-brasil');

entregaBrasil.addEventListener('click', function() {
    infoEntregaBrasil.textContent =
        'Enviamos nossos produtos para todo o Brasil. Consulte as condições de entrega para sua região.';

    infoEntregaBrasil.style.display =
        infoEntregaBrasil.style.display === 'none' ? 'block' : 'none';
});



const entregaGratis = document.getElementById('entrega-gratis');
const infoEntregaGratis = document.getElementById('info-entrega-gratis');
entregaGratis.addEventListener('click', function() {    
    infoEntregaGratis.textContent = 'Você ganha frete grátis acima de R$150.'; 
    infoEntregaGratis.style.display = infoEntregaGratis.style.display === 'none' ? 'block' : 'none'; 
});

const prazoEntrega = document.getElementById('prazo-entrega');
const infoPrazoEntrega = document.getElementById('info-prazo-entrega');
prazoEntrega.addEventListener('click', function() {
    // alert('Prazo de entrega de 3 a 10 dia!');
    infoPrazoEntrega.textContent = 'O prazo de Entrega de 3 a 10 dias úteis.';
    infoPrazoEntrega.style.display = infoPrazoEntrega.style.display === 'none' ? 'block' : 'none';
});





//==========================================
// CARREGAR PRODUTOS DO SUPABASE
//==========================================

async function carregarProdutosSupabase() {

    const { data, error } = await clienteSupabase
        .from('produtos')
        .select('*')
        .eq('ativo', true);

    if (error) {
        console.error('Erro ao carregar produtos:', error);
        return;
    }

    console.log('Produtos carregados:', data);
    console.log('Quantidade de produtos:', data.length);



    const secaoProdutos = document.getElementById('produtos');

    secaoProdutos.innerHTML = '';


    data.forEach(function(produto) {
        const artigo = document.createElement('article');
        // Guardar o caminho da foto do verso no produto
artigo.dataset.imagemVerso = produto.imagem_verso || '';

        artigo.className = 'produto';
        artigo.dataset.id = produto.id;
        artigo.dataset.categoria = produto.categoria;
        const imagem = document.createElement('img');
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;
        const titulo = document.createElement('h2');
        titulo.textContent = produto.nome;
        const preco = document.createElement('p');
        preco.className = 'preco';
        preco.textContent = 'R$ ' + Number(produto.preco).toFixed(2).replace('.', ',');
        const estoque = document.createElement('p');
        estoque.className = 'estoque';

        estoque.innerHTML = 'Estoque: <span>' + produto.estoque + '</span> unidade(s)';
        const tamanho = document.createElement('p');
        tamanho.textContent = 'Tamanho: ' + produto.tamanho;
        artigo.appendChild(tamanho);

        artigo.appendChild(imagem);
        artigo.appendChild(titulo);
        artigo.appendChild(preco);
        artigo.appendChild(estoque);
        const botaoDetalhes = document.createElement('button');
        botaoDetalhes.className = 'btn-detalhes';
        botaoDetalhes.textContent = 'Ver detalhes';
        artigo.appendChild(botaoDetalhes);

        
    
const botaoComprar = document.createElement('button');
botaoComprar.className = 'btn-comprar';

// Verificar se existe estoque disponível
if (Number(produto.estoque) > 0) {
    botaoComprar.textContent = 'Comprar';
    botaoComprar.disabled = false;
} else {
    botaoComprar.textContent = 'Produto esgotado';
    botaoComprar.disabled = true;
}

artigo.appendChild(botaoComprar);
    



        secaoProdutos.appendChild(artigo);
});
    produtos = document.querySelectorAll('.produto');
    botoesComprar = document.querySelectorAll('.btn-comprar');
    botoesDetalhes = document.querySelectorAll('.btn-detalhes');

    configurarBotoesComprar();



    
botoesDetalhes.forEach(function(botao) {

    botao.addEventListener('click', function() {

        // Localizar o produto selecionado
        const produto = botao.closest('.produto');

        produtoSelecionadoModal = produto;

        // Obter os dados do produto
        const nome = produto.querySelector('h2').textContent;
        const imagem = produto.querySelector('img').src;
        const imagemVerso = produto.dataset.imagemVerso;
        const preco = produto.querySelector('.preco').textContent;
        const descricao = produto.querySelector('p:last-of-type').textContent;

        // Atualizar as informações da janela
        modal.querySelector('.modal-nome').textContent = nome;
        modal.querySelector('.modal-img').src = imagem;
        modal.querySelector('.modal-preco').textContent = preco;
        modal.querySelector('.modal-descricao').textContent = descricao;

        // Localizar as duas miniaturas
        const miniaturas = modal.querySelectorAll('.miniatura-produto');

        // Configurar a foto da frente
        miniaturas[0].src = imagem;
        miniaturas[0].style.display = 'inline-block';

        // Configurar a foto do verso
        if (imagemVerso) {
            miniaturas[1].src = imagemVerso;
            miniaturas[1].style.display = 'inline-block';
        } else {
            miniaturas[1].style.display = 'none';
        }

        // Abrir a janela de detalhes
        modal.style.display = 'flex';

    });

});

// Localizar as miniaturas da janela de detalhes
const miniaturasModal = modal.querySelectorAll('.miniatura-produto');

// Percorrer cada miniatura
miniaturasModal.forEach(function(miniatura) {

    // Detectar o clique na miniatura
    miniatura.addEventListener('click', function() {

        // Trocar a foto grande pela foto clicada
        modal.querySelector('.modal-img').src = miniatura.src;

    });

});

}
// Iniciar o carregamento dos produtos
carregarProdutosSupabase();







// Receber atualizações dos produtos em tempo real
const canalProdutos = clienteSupabase
    .channel('atualizacoes-produtos')
    .on(
        'postgres_changes',
        {
            event: '*',
            schema: 'public',
            table: 'produtos'
        },
        function(payload) {
            console.log('Produto atualizado:', payload);

            carregarProdutosSupabase();
        }
    )
    .subscribe((status) => {
    console.log('Status do Realtime:', status);
});








