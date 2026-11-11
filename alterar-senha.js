

const formulario = document.getElementById('form-alterar-senha');
const senha = document.getElementById('senha');
const confirmarSenha = document.getElementById('confirmar-senha');
const mensagemAlteracao = document.getElementById('mensagem-alteracao');

// Verifica se existe uma sessão válida de recuperação
async function verificarSessao() {
    const { data, error } = await clienteSupabase.auth.getSession();

    if (error || !data.session) {
        formulario.querySelector('button[type="submit"]').disabled = true;

        mensagemAlteracao.textContent =
            'Link de recuperação inválido ou expirado. Solicite um novo link.';

        return false;
    }

    return true;
}

formulario.addEventListener('submit', async function(event) {
    event.preventDefault();

    mensagemAlteracao.textContent = '';
    mensagemAlteracao.classList.remove('sucesso');

    const sessaoValida = await verificarSessao();

    if (!sessaoValida) {
        return;
    }

    const valorSenha = senha.value;
    const valorConfirmarSenha = confirmarSenha.value;

    if (valorSenha.length < 6) {
        mensagemAlteracao.textContent =
            'A senha precisa ter pelo menos 6 caracteres.';
        return;
    }

    if (valorSenha !== valorConfirmarSenha) {
        mensagemAlteracao.textContent =
            'As senhas não são iguais.';
        return;
    }

    try {
        const { error } = await clienteSupabase.auth.updateUser({
            password: valorSenha
        });

        if (error) {
            throw error;
        }

        mensagemAlteracao.textContent =
            'Senha alterada com sucesso! Você já pode entrar na sua conta.';

        mensagemAlteracao.classList.add('sucesso');

        formulario.reset();

    } catch (erro) {
        console.error('Erro ao alterar senha:', erro);

        mensagemAlteracao.textContent =
            'Não foi possível alterar a senha. Solicite um novo link de recuperação.';
    }
});

// Verifica a sessão assim que a página abre
verificarSessao();
