

const formulario = document.querySelector('form');
const email = document.getElementById('email');
const senha = document.getElementById('senha');
const mensagemLogin = document.getElementById('mensagem-login');

function salvarUsuarioLocal(usuario) {
    const dadosUsuario = {
        nome: usuario.user_metadata?.nome || usuario.email.split('@')[0],
        email: usuario.email
    };
    localStorage.setItem(
        'usuarioLogado',
        JSON.stringify(dadosUsuario)
    );
}

async function verificarSessao() {
    const { data, error } = await clienteSupabase.auth.getSession(); 
     

    if (error) {
        console.error('Erro ao verificar sessão', error);
        return;
    }

    if (data.session) {
       salvarUsuarioLocal(data.session.user);

       window.location.href = 'index.html';
    }
}

verificarSessao();


formulario.addEventListener('submit', async function(event) {
    event.preventDefault();

    mensagemLogin.textContent = '';
    mensagemLogin.classList.remove('sucesso');

    const valorEmail = email.value.trim();
    const valorSenha = senha.value;
   

    if(valorEmail === '' || valorSenha === '') {
        mensagemLogin.textContent = 'Preencha todos os campos.'
        return;
    }  


    if (!email.checkValidity()) {
        mensagemLogin.textContent = 'Digite um e-mail válido.'
        return;
    }

    const {data, error } = await clienteSupabase.auth.signInWithPassword({
        email: valorEmail,
        password: valorSenha
    });

    if (error) {
        console.error('Erro no login:', error);

        if (error.message.toLowerCase().includes('email not confirmed')) {
            mensagemLogin.textContent = 'Confirme seu e-mail antes de entrar.';
        } else if (error.message.toLowerCase().includes('invalid login credentials')) {
            mensagemLogin.textContent = 'E-mail ou senha incorretos.';
        } else {
            mensagemLogin.textContent = 'Não foi possível realizar o login. Tente novamente.'
        }
        return;        
    }
    salvarUsuarioLocal(data.user);

    mensagemLogin.classList.add('sucesso');

    mensagemLogin.textContent = 'Login realizado com sucesso!';

    setTimeout(function() {
        window.location.href = 'index.html';
    }, 1500);

});









    

