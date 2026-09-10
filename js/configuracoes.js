// ==========================================
// CONFIGURAÇÕES - NEXXT TELECOM
// ==========================================

const clienteSalvo = localStorage.getItem("clienteNexxt");
const clienteLogado = localStorage.getItem("clienteLogado");
if (!clienteSalvo || clienteLogado !== "true") {
  window.location.href = "login.html";
}

const cliente = JSON.parse(clienteSalvo);

// Preenche os campos

document.getElementById("nome").value = cliente.nome;
document.getElementById("telefone").value = cliente.telefone;
document.getElementById("email").value = cliente.email;

if (cliente.endereco) {
  document.getElementById("endereco").value = cliente.endereco;
}

const formulario = document.getElementById("form-configuracoes");
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  cliente.nome = document.getElementById("nome").value;
  cliente.telefone = document.getElementById("telefone").value;
  cliente.email = document.getElementById("email").value;
  cliente.endereco = document.getElementById("endereco").value;
  const senhaAtual = document.getElementById("senha-atual").value;
  const novaSenha = document.getElementById("nova-senha").value;
  const confirmarSenha = document.getElementById("confirmar-senha").value;

  if (novaSenha !== "") {
    if (senhaAtual !== cliente.senha) {
      alert("Senha atual incorreta.");
      return;
    }

    if (novaSenha !== confirmarSenha) {
      alert("As novas senhas não conferem.");
      return;
    }

    cliente.senha = novaSenha;
  }

  localStorage.setItem("clienteNexxt", JSON.stringify(cliente));

  alert("Dados atualizados com sucesso!");
});
