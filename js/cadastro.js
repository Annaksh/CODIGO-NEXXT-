// ==========================================
// CADASTRO - NEXXT TELECOM
// ==========================================

const formularioCadastro = document.getElementById("form-cadastro");

formularioCadastro.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const cpf = document.getElementById("cpf").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const senha = document.getElementById("senha").value;
  const confirmarSenha = document.getElementById("confirmar-senha").value;

  if (senha !== confirmarSenha) {
    alert("As senhas não são iguais.");
    return;
  }

  const cliente = {
    nome: nome,
    cpf: cpf,
    telefone: telefone,
    email: email,
    senha: senha,
    plano: "600 MEGA",
    status: "Conexão ativa",
  };

  localStorage.setItem("clienteNexxt", JSON.stringify(cliente));

  alert("Cadastro realizado com sucesso!");

  window.location.href = "login.html";
});
