
alert("Bem-Vindo a Grand Line pequeno sonhador!");

function mostrarSenha(idCampo, botao) {
    const campo = document.getElementById(idCampo);

    if (campo.type === "password") {
        campo.type = "text";
        botao.textContent = "Ocultar senha";
    } else {
        campo.type = "password";
        botao.textContent = "Mostrar";
    }
}

// Validação do formulário
const formulario = document.getElementById("formCadastro");

formulario.addEventListener("submit", function(event) {

    const nome = document.getElementById("primeironome");
    const senha = document.getElementById("senha");
    const confirmarSenha = document.getElementById("confirmarSenha");
    const mensagem = document.getElementById("mensagemErro");

    // Impede o envio automático
    event.preventDefault();

    // Limpa a mensagem anterior
    mensagem.textContent = "";

    // Verifica se o nome foi preenchido corretamente
    if (nome.value.trim() === "") {
        mensagem.textContent = "Por favor, preencha seu nome!";
        nome.focus();
        return;
    }

    // Verifica se as senhas são iguais
    if (senha.value !== confirmarSenha.value) {
        mensagem.textContent = "As senhas não coincidem!";
        confirmarSenha.focus();
        return;
    }

    // Se todas as verificações passarem, entra no site
    window.location.href = "paginas/inicio.html";

});

// Limpa a mensagem quando o usuário alterar os campos
document.querySelectorAll("input").forEach(function(campo) {

    campo.addEventListener("input", function() {
        document.getElementById("mensagemErro").textContent = "";
    });

});
