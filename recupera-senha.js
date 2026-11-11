const formulario = document.getElementById('form-recuperar-senha');
const email = document.getElementById('email');
const mensagemRecuperacao = document.getElementById('mensagem-recuperacao');

formulario.addEventListener('submit', async function(event) {  
    event.preventDefault();

    mensagemRecuperacao.textContent = '';
    mensagemRecuperacao.classList.remove('sucesso');

    const valorEmail = email.value.trim();

    if (valorEmail === '') {
        mensagemRecuperacao.textContent = 'Informe seu e-mail.';
        return;
    }

    if (!email.checkValidity()) {
        mensagemRecuperacao.textContent = 'Digite um e-mail válido';
        return;
    }

    try {
        const { error } = await clienteSupabase.auth.resetPasswordForEmail(
            valorEmail,
            {
               redirectTo: 'http://127.0.0.1:5500/alterar-senha.html'
            }
        );

        if (error) {
            throw error;
        }

        mensagemRecuperacao.textContent = 
         'Se o e-mail estiver cadastrado, você receberá as instruções de recuperação.';

         mensagemRecuperacao.classList.add('sucesso');

         formulario.reset();

    } catch (erro) {
        console.error('Erro na recuperação:', erro);

        mensagemRecuperacao.textContent = 
         'Não foi possível solicitar a recuperação. Tente novamente.';
    }
});
    