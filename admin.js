// Guardar o ID do produto que está sendo editado
let produtoEditandoId = null;


// Verificar se o usuário é administrador
async function verificarAdministrador() {

    // Buscar o usuário que está conectado
    const { data: { user }, error } =
        await clienteSupabase.auth.getUser();

    // Se não estiver conectado, voltar para o login
    if (error || !user) {
        window.location.href = 'login.html';
        return;
    }

    // Procurar o usuário na tabela administradores
    const { data: administrador, error: erroAdmin } =
        await clienteSupabase
            .from('administradores')
            .select('user_id')
            .eq('user_id', user.id)
            .maybeSingle();

    // Se houver erro na consulta, interromper o acesso
    if (erroAdmin) {
        console.error('Erro ao verificar administrador:', erroAdmin);
        alert('Não foi possível verificar sua autorização.');
        return;
    }

    // Se não for administrador, voltar para a loja
    if (!administrador) {
        alert('Acesso permitido somente ao administrador.');
        window.location.href = 'index.html';
        return;
    }

    // Se chegou aqui, o usuário é administrador
    console.log('Administrador autorizado!');

    await carregarTotalPedidos();
    await carregarPedidosPendentes();
    await carregarTotalVendas();
    await carregarListaPedidos();
    await carregarListaProdutos();
}

// Executar a verificação
verificarAdministrador();




// Buscar a quantidade total de pedidos
async function carregarTotalPedidos() {

    // Consultar a tabela pedidos no Supabase
    const { count, error } = await clienteSupabase
        .from('pedidos')
        .select('id', { count: 'exact', head: true });

    // Verificar se ocorreu algum erro
    if (error) {
        console.error('Erro ao carregar pedidos:', error);
        return;
    }

    // Mostrar a quantidade no cartão
    document.getElementById('total-pedidos').textContent = count;
}



// Buscar a quantidade de pedidos pendentes
async function carregarPedidosPendentes() {

    // Consultar somente os pedidos com status pendente
    const { count, error } = await clienteSupabase
        .from('pedidos')
        .select('id', { count: 'exact', head: true })
        .eq('status', 'pendente');

    // Verificar se ocorreu algum erro
    if (error) {
        console.error('Erro ao carregar pedidos pendentes:', error);
        return;
    }

    // Mostrar a quantidade no cartão
    document.getElementById('pedidos-pendentes').textContent = count;
}





// Buscar o valor total dos pedidos
async function carregarTotalVendas() {

    // Consultar os valores dos pedidos
    const { data: pedidos, error } = await clienteSupabase
        .from('pedidos')
        .select('total');

    // Verificar se ocorreu algum erro
    if (error) {
        console.error('Erro ao carregar vendas:', error);
        return;
    }

    // Somar os valores dos pedidos
    const totalVendas = pedidos.reduce((soma, pedido) => {
        return soma + Number(pedido.total || 0);
    }, 0);

    // Formatar o valor como moeda brasileira
    const valorFormatado = totalVendas.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    // Mostrar o resultado no cartão
    document.getElementById('total-vendas').textContent = valorFormatado;
}



// Buscar os pedidos dos clientes
async function carregarListaPedidos() {

    // Consultar os pedidos mais recentes primeiro
    const { data: pedidos, error } = await clienteSupabase
        .from('pedidos')
        .select('*')
        .order('created_at', { ascending: false });

    // Verificar se ocorreu algum erro
    if (error) {
        console.error('Erro ao carregar lista de pedidos:', error);
        return;
    }

    // Localizar a área onde os pedidos serão exibidos
    const listaPedidos = document.getElementById('lista-pedidos');

    // Verificar se existem pedidos
    if (pedidos.length === 0) {
        listaPedidos.innerHTML = '<p>Nenhum pedido encontrado.</p>';
        return;
    }

    // Limpar a mensagem de carregamento
    listaPedidos.innerHTML = '';

    // Percorrer todos os pedidos encontrados
    pedidos.forEach((pedido) => {

        // Criar um cartão para cada pedido
        const cartao = document.createElement('div');
        cartao.classList.add('pedido');

        // Mostrar as informações do pedido
        cartao.innerHTML = `
            <h3>Pedido nº ${pedido.id}</h3>
            <p><strong>Cliente:</strong> ${pedido.nome_cliente || 'Não informado'}</p>
            <p><strong>E-mail:</strong> ${pedido.email_cliente || 'Não informado'}</p>
            <p><strong>Telefone:</strong> ${pedido.telefone_cliente || 'Não informado'}</p>
            <p><strong>Endereço:</strong> ${pedido.endereco_cliente || 'Não informado'}</p>
            <p><strong>Total:</strong> ${Number(pedido.total || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
            <p><strong>Pagamento:</strong> ${pedido.forma_pagamento || 'Não informado'}</p>
           <label>Status do pedido:</label>

            <select class="select-status" data-id="${pedido.id}">
                <option value="pendente" ${pedido.status === 'pendente' ? 'selected' : ''}>Pendente</option>
                <option value="preparando" ${pedido.status === 'preparando' ? 'selected' : ''}>Em preparação</option>
                <option value="enviado" ${pedido.status === 'enviado' ? 'selected' : ''}>Enviado</option>
                <option value="concluido" ${pedido.status === 'concluido' ? 'selected' : ''}>Concluído</option>
                <option value="cancelado" ${pedido.status === 'cancelado' ? 'selected' : ''}>Cancelado</option>
            </select>

            <button class="btn-historico" data-id="${pedido.id}">
                  Ver histórico
            </button>

            <div class="historico-pedido" id="historico-${pedido.id}"></div>
        `;

        // Colocar o cartão na página
        listaPedidos.appendChild(cartao);
    });



    // Detectar o clique no botão Ver histórico
    listaPedidos.querySelectorAll('.btn-historico').forEach((botao) => {

        botao.addEventListener('click', function() {

            // Identificar o pedido
            const id = this.dataset.id;

            // Carregar o histórico desse pedido
            carregarHistoricoPedido(id);

        });

    });





    // Detectar quando o administrador mudar o status
listaPedidos.querySelectorAll('.select-status').forEach((campo) => {

    campo.addEventListener('change', async function() {

        // Pegar o número do pedido
        const id = this.dataset.id;

        // Pegar o novo status escolhido
        const novoStatus = this.value;

        // Salvar a alteração no Supabase
        await alterarStatusPedido(id, novoStatus);

    });

});

}


// Alterar o status de um pedido e registrar no histórico
async function alterarStatusPedido(id, novoStatus) {

    // Buscar o usuário administrador conectado
    const { data: { user }, error: erroUsuario } =
        await clienteSupabase.auth.getUser();

    if (erroUsuario || !user) {
        alert('Não foi possível identificar o administrador.');
        return;
    }

    // Buscar o status atual do pedido
    const { data: pedido, error: erroBusca } =
        await clienteSupabase
            .from('pedidos')
            .select('status')
            .eq('id', id)
            .maybeSingle();

    if (erroBusca || !pedido) {
        console.error('Erro ao buscar pedido:', erroBusca);
        alert('Não foi possível localizar o pedido.');
        return;
    }

    // Guardar o status anterior
    const statusAnterior = pedido.status;

    // Atualizar o pedido no Supabase
    const { data: pedidoAtualizado, error: erroAtualizacao } =
        await clienteSupabase
            .from('pedidos')
            .update({ status: novoStatus })
            .eq('id', id)
            .select('id')
            .maybeSingle();

    if (erroAtualizacao || !pedidoAtualizado) {
        console.error('Erro ao atualizar pedido:', erroAtualizacao);
        alert('Não foi possível atualizar o pedido.');
        return;
    }

    // Registrar a alteração na tabela de histórico
    const { error: erroHistorico } =
        await clienteSupabase
            .from('historico_pedidos')
            .insert({
                pedido_id: id,
                status_anterior: statusAnterior,
                status_novo: novoStatus,
                administrador_id: user.id
            });

    if (erroHistorico) {
        console.error('Erro ao registrar histórico:', erroHistorico);
        alert('Pedido atualizado, mas houve erro ao registrar o histórico.');
        await carregarPedidosPendentes();
        await carregarListaPedidos();
        return;
    }

    // Atualizar os dados do painel
    await carregarPedidosPendentes();
    await carregarListaPedidos();

    alert('Pedido atualizado e histórico registrado com sucesso!');
}






// Buscar o histórico de um pedido
async function carregarHistoricoPedido(id) {

    // Localizar o espaço onde o histórico será exibido
    const areaHistorico = document.getElementById(`historico-${id}`);

    // Mostrar mensagem enquanto carrega
    areaHistorico.innerHTML = '<p>Carregando histórico...</p>';

    // Consultar o histórico no Supabase
    const { data: historico, error } = await clienteSupabase
        .from('historico_pedidos')
        .select('*')
        .eq('pedido_id', id)
        .order('created_at', { ascending: false });

    // Verificar erros
    if (error) {
        console.error('Erro ao carregar histórico:', error);
        areaHistorico.innerHTML = '<p>Erro ao carregar histórico.</p>';
        return;
    }

    // Verificar se existem registros
    if (historico.length === 0) {
        areaHistorico.innerHTML = '<p>Nenhuma alteração registrada.</p>';
        return;
    }

    // Buscar os nomes dos administradores
    const idsAdministradores = [
        ...new Set(historico.map(registro => registro.administrador_id).filter(Boolean))
    ];

    const { data: administradores, error: erroAdmin } = await clienteSupabase
        .from('administradores')
        .select('user_id, nome')
        .in('user_id', idsAdministradores);

    if (erroAdmin) {
        console.error('Erro ao buscar administradores:', erroAdmin);
    }

    // Mostrar cada alteração
    areaHistorico.innerHTML = historico.map(registro => {

        // Formatar data e hora
        const data = new Date(registro.created_at).toLocaleString('pt-BR');

        // Localizar o nome do administrador
        const administrador = administradores?.find(
            admin => admin.user_id === registro.administrador_id
        );

        const nomeAdministrador = administrador?.nome || 'Não identificado';

        return `
            <div class="registro-historico">
                <p><strong>Data:</strong> ${data}</p>
                <p><strong>Administrador:</strong> ${nomeAdministrador}</p>
                <p><strong>Status anterior:</strong> ${registro.status_anterior}</p>
                <p><strong>Novo status:</strong> ${registro.status_novo}</p>
            </div>
        `;

    }).join('');
}


// Buscar os produtos cadastrados no Supabase
async function carregarListaProdutos() {

    // Consultar a tabela produtos
    const { data: produtos, error } = await clienteSupabase
        .from('produtos')
        .select('id, nome, categoria, preco, imagem, imagem_verso, tamanho, estoque, ativo')

    // Verificar se ocorreu algum erro
    if (error) {
        console.error('Erro ao carregar produtos:', error);
        document.getElementById('lista-produtos').textContent =
            'Erro ao carregar produtos.';
        return;
    }

    // Localizar a área de exibição dos produtos
    const listaProdutos = document.getElementById('lista-produtos');

    // Verificar se existem produtos cadastrados
    if (produtos.length === 0) {
        listaProdutos.textContent = 'Nenhum produto cadastrado.';
        return;
    }

    // Limpar a mensagem de carregamento
    listaProdutos.innerHTML = '';

    // Percorrer os produtos encontrados
    produtos.forEach((produto) => {

        // Criar um cartão para cada produto
        const cartao = document.createElement('div');
        cartao.classList.add('produto');

        // Criar o título do produto
        const nome = document.createElement('h3');
        nome.textContent = produto.nome;

        // Criar as informações do produto
        const categoria = document.createElement('p');
        categoria.textContent = 'Categoria: ' + produto.categoria;

        const preco = document.createElement('p');
        preco.textContent = 'Preço: ' +
            Number(produto.preco).toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            });

        const tamanho = document.createElement('p');
        tamanho.textContent = 'Tamanho: ' + produto.tamanho;

        const estoque = document.createElement('p');
        estoque.textContent = 'Estoque: ' + produto.estoque;

        const ativo = document.createElement('p');
        ativo.textContent = produto.ativo ? 'Produto ativo' : 'Produto inativo';

        // Colocar as informações dentro do cartão
        cartao.appendChild(nome);
        cartao.appendChild(categoria);
        cartao.appendChild(preco);
        cartao.appendChild(tamanho);
        cartao.appendChild(estoque);
        cartao.appendChild(ativo);

        // Criar o botão de editar
const botaoEditar = document.createElement('button');

// Definir o texto do botão
botaoEditar.textContent = 'Editar';

// Adicionar uma classe para estilização
botaoEditar.classList.add('btn-editar-produto');

// Guardar o ID do produto no botão
botaoEditar.dataset.id = produto.id;

// Colocar o botão dentro do cartão
cartao.appendChild(botaoEditar);    
        // Colocar o cartão na página
        listaProdutos.appendChild(cartao);

    });

        // Localizar todos os botões de editar
    listaProdutos.querySelectorAll('.btn-editar-produto').forEach((botao) => {

        // Detectar o clique no botão
        botao.addEventListener('click', function() {

            // Pegar o ID do produto
            const id = this.dataset.id;

            // Abrir os dados do produto para edição
            editarProduto(id);

        });

    });
}

// Buscar os dados de um produto para edição
async function editarProduto(id) {

    // Consultar o produto no Supabase
    const { data: produto, error } = await clienteSupabase
        .from('produtos')
        .select('id, nome, categoria, preco, imagem, imagem_verso, tamanho, estoque, ativo')
        .eq('id', id)
        .maybeSingle();

    // Verificar se ocorreu algum erro
    if (error || !produto) {
        console.error('Erro ao buscar produto:', error);
        alert('Não foi possível carregar os dados do produto.');
        return;
    }

    // Guardar o ID do produto que está sendo editado
    produtoEditandoId = produto.id;

    // Preencher o nome
    document.getElementById('nome-produto').value = produto.nome;

    // Preencher a categoria
    document.getElementById('categoria-produto').value = produto.categoria;

    // Preencher o preço
    document.getElementById('preco-produto').value = produto.preco;

   
    // Preencher a foto da frente
document.getElementById('imagem-produto').value = produto.imagem || '';

// Mostrar a prévia da frente
const previaImagem = document.getElementById('previa-imagem');

previaImagem.src = produto.imagem || '';
previaImagem.style.display = produto.imagem ? 'block' : 'none';


// Preencher a foto do verso
document.getElementById('imagem-verso-produto').value =
    produto.imagem_verso || '';

// Mostrar a prévia do verso
const previaImagemVerso = document.getElementById('previa-imagem-verso');

previaImagemVerso.src = produto.imagem_verso || '';
previaImagemVerso.style.display =
    produto.imagem_verso ? 'block' : 'none';

    // Preencher o tamanho
    document.getElementById('tamanho-produto').value = produto.tamanho;

    // Preencher o estoque
    document.getElementById('estoque-produto').value = produto.estoque;

    // Preencher a situação do produto
    document.getElementById('ativo-produto').value =
        produto.ativo ? 'true' : 'false';

    // Abrir o formulário
    document.getElementById('formulario-produto').style.display = 'block';
}

// Configurar os botões do formulário de produtos
function configurarFormularioProduto() {

    // Localizar o botão de cadastrar
    const botaoNovo = document.getElementById('btn-novo-produto');

    // Localizar o formulário
    const formulario = document.getElementById('formulario-produto');

    // Localizar o botão de cancelar
    const botaoCancelar = document.getElementById('btn-cancelar-produto');

    // Localizar o botão de salvar
    const botaoSalvar = document.getElementById('btn-salvar-produto');
    // Localizar o campo do caminho da imagem
    const campoImagem = document.getElementById('imagem-produto');

    // Localizar o campo da foto do verso
const campoImagemVerso = document.getElementById('imagem-verso-produto');

// Localizar a prévia da foto do verso
const previaImagemVerso = document.getElementById('previa-imagem-verso');

    // Localizar o elemento que mostrará a prévia
    const previaImagem = document.getElementById('previa-imagem');

    // Atualizar a prévia quando o caminho da imagem mudar
campoImagem.addEventListener('input', function() {

    // Obter o caminho digitado
    const caminho = campoImagem.value.trim();

    // Se existir um caminho, mostrar a imagem
    if (caminho !== '') {

        previaImagem.src = caminho;
        previaImagem.style.display = 'block';

    } else {

        // Esconder a imagem se o campo estiver vazio
        previaImagem.src = '';
        previaImagem.style.display = 'none';

    }

});

// Atualizar a prévia da foto do verso
campoImagemVerso.addEventListener('input', function() {

    // Obter o caminho digitado
    const caminho = campoImagemVerso.value.trim();

    // Mostrar a imagem se existir um caminho
    if (caminho !== '') {

        previaImagemVerso.src = caminho;
        previaImagemVerso.style.display = 'block';

    } else {

        // Esconder a prévia se o campo estiver vazio
        previaImagemVerso.src = '';
        previaImagemVerso.style.display = 'none';

    }

});



    // Abrir o formulário ao clicar em cadastrar
    botaoNovo.addEventListener('click', function() {


        

    // Informar que não estamos editando nenhum produto
    produtoEditandoId = null;

    // Limpar os campos do formulário
    document.getElementById('nome-produto').value = '';
    document.getElementById('categoria-produto').value = '';
    document.getElementById('preco-produto').value = '';
    document.getElementById('imagem-produto').value = '';

    // Limpar o campo da foto do verso
document.getElementById('imagem-verso-produto').value = '';

// Limpar a prévia da foto do verso
previaImagemVerso.src = '';
previaImagemVerso.style.display = 'none';


   


        // Limpar também a fotografia da prévia
    previaImagem.src = '';
    previaImagem.style.display = 'none';    

    document.getElementById('tamanho-produto').value = '';
    document.getElementById('estoque-produto').value = '';
    document.getElementById('ativo-produto').value = 'true';

    // Abrir o formulário
    formulario.style.display = 'block';


    

});

    // Salvar o produto ao clicar no botão
    botaoSalvar.addEventListener('click', function() {
    salvarProduto();
});

   // Fechar o formulário ao clicar em cancelar
botaoCancelar.addEventListener('click', function() {

    // Fechar o formulário
    formulario.style.display = 'none';

    // Limpar o ID do produto em edição
    produtoEditandoId = null;

});

}

// Executar a configuração dos botões
configurarFormularioProduto();

// Cadastrar um novo produto no Supabase
async function salvarProduto() {

    // Localizar a imagem de prévia
    const previaImagem = document.getElementById('previa-imagem');

        // Pegar o nome do produto
    const nome = document.getElementById('nome-produto').value.trim();

    // Pegar a categoria do produto
    const categoria = document.getElementById('categoria-produto').value;

    // Pegar o preço do produto
    const preco = Number(document.getElementById('preco-produto').value);

    // Pegar o caminho da imagem
    const imagem = document.getElementById('imagem-produto').value.trim();

    // Pegar o caminho da foto do verso
const imagemVerso = document.getElementById('imagem-verso-produto').value.trim();

    // Pegar o tamanho do produto
    const tamanho = document.getElementById('tamanho-produto').value.trim();

    // Pegar a quantidade em estoque
    const estoque = Number(document.getElementById('estoque-produto').value);

    // Pegar a situação do produto
    const ativo = document.getElementById('ativo-produto').value === 'true';


        // Verificar se os campos obrigatórios foram preenchidos
    if (
        !nome ||
        !categoria ||
        !Number.isFinite(preco) ||
        preco <= 0 ||
        !imagem ||
        !tamanho ||
        !Number.isInteger(estoque) ||
        estoque < 0
    ) {

        alert('Preencha todos os campos corretamente.');

        return;
    }

    // Preparar os dados do produto
const dadosProduto = {
    nome: nome,
    categoria: categoria,
    preco: preco,
    imagem: imagem,
    imagem_verso: imagemVerso,
    tamanho: tamanho,
    estoque: estoque,
    ativo: ativo
};

// Verificar se o produto já está sendo editado
const estavaEditando = produtoEditandoId !== null;

// Verificar se estamos cadastrando ou editando
let resultado;

if (produtoEditandoId === null) {

    // Cadastrar um produto novo
    resultado = await clienteSupabase
        .from('produtos')
        .insert([dadosProduto]);

} else {

    // Atualizar um produto existente
    resultado = await clienteSupabase
        .from('produtos')
        .update(dadosProduto)
        .eq('id', produtoEditandoId);

}

// Guardar o resultado da operação
const { data, error } = resultado;


    // Verificar se ocorreu algum erro
if (error) {

    console.error('Erro ao salvar produto:', error);

    alert('Não foi possível salvar o produto.');

    return;

}

// Limpar o ID do produto editado
produtoEditandoId = null;

    
    // Limpar os campos do formulário
    document.getElementById('nome-produto').value = '';
    document.getElementById('categoria-produto').value = '';
    document.getElementById('preco-produto').value = '';
    document.getElementById('imagem-produto').value = '';


    // Limpar a foto do verso
document.getElementById('imagem-verso-produto').value = '';

// Limpar a prévia da foto do verso
const previaImagemVerso = document.getElementById('previa-imagem-verso');

previaImagemVerso.src = '';
previaImagemVerso.style.display = 'none';


        // Esconder a prévia da imagem
    previaImagem.src = '';
    previaImagem.style.display = 'none';

    document.getElementById('tamanho-produto').value = '';
    document.getElementById('estoque-produto').value = '';
    document.getElementById('ativo-produto').value = 'true';

    // Fechar o formulário
    document.getElementById('formulario-produto').style.display = 'none';    


        // Atualizar a lista de produtos
    await carregarListaProdutos();

    // Avisar qual operação foi realizada
if (estavaEditando) {

    alert('Produto atualizado com sucesso!');

} else {

    alert('Produto cadastrado com sucesso!');

}

}

