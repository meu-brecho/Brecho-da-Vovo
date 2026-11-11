
const formulario = document.getElementById('form-cadastro');
const nome = document.getElementById('nome');
const email = document.getElementById('email');
const telefone = document.getElementById('telefone');
const endereco = document.getElementById('endereco');
const senha = document.getElementById('senha');
const confirmarSenha = document.getElementById('confirmar-senha');
const mensagemCadastro = document.getElementById('mensagem-cadastro');

formulario.addEventListener('submit', async function(event) {
    event.preventDefault();

    mensagemCadastro.textContent = '';
    mensagemCadastro.classList.remove('sucesso');

    const valorNome = nome.value.trim();
    const valorEmail = email.value.trim();
    const valorSenha = senha.value;
    const valorConfirmarSenha = confirmarSenha.value;
    const valorTelefone = telefone.value.trim();
    const valorEndereco = endereco.value.trim();  


    if (
        valorNome === '' ||
        valorEmail === '' ||
        valorTelefone === '' ||
        valorEndereco === '' ||
        valorSenha === '' ||
        valorConfirmarSenha === ''
    ) {
        mensagemCadastro.textContent = 'Preencha todos os campos.';
        return;
    }

    if (!email.checkValidity()) {
        mensagemCadastro.textContent = 'Digite um e-mail válido.';
        return;
    }

    if (valorSenha.length < 6) {
        mensagemCadastro.textContent = 'A senha deve ter pelo menos 6 caracteres.';
        return;
    }

    if (valorSenha !== valorConfirmarSenha) {
        mensagemCadastro.textContent = 'As senhas não são iguais.';
        return;
    }

    try {
        const { error } = await clienteSupabase.auth.signUp({
            email: valorEmail,
            password: valorSenha,

            options: {
                data: {
                    nome: valorNome,
                    telefone: valorTelefone,
                    endereco: valorEndereco
                }
            }
        });

        if (error) {
            throw error;
        }

        mensagemCadastro.textContent =
            'Cadastro iniciado! Confira seu e-mail para confirmar sua conta.';

        mensagemCadastro.classList.add('sucesso');

        formulario.reset();

    } catch (erro) {
        console.error('Erro no cadastro:', erro);

        mensagemCadastro.textContent =
            'Não foi possível realizar o cadastro. Tente novamente.';
    }
});
