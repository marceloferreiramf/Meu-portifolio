const formLogin = document.getElementById('form-login');
const campoEmail = document.getElementById('email');
const campoSenha = document.getElementById('senha');

formLogin.addEventListener('submit', function(evento) {
    
    evento.preventDefault();

    const emailValor = campoEmail.value.trim();
    const senhaValor = campoSenha.value.trim();

    if (senhaValor.length < 6) {
        alert("A senha deve ter pelo menos 6 caracteres.");
        return; 
    }

    console.log("Login efetuado com sucesso!");
    alert("Bem-vindo! Login realizado com sucesso.");

    window.location.href = "../Painel-Agendamento/index.html"; 
});