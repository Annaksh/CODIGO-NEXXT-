// ==========================================
// PERFIL - NEXXT TELECOM
// ==========================================

const clienteSalvo = localStorage.getItem("clienteNexxt");
const clienteLogado = localStorage.getItem("clienteLogado");

// Protege a página
if (!clienteSalvo || clienteLogado !== "true") {
  window.location.href = "login.html";
} else {
  const cliente = JSON.parse(clienteSalvo);

  document.getElementById("perfil-nome").textContent =
    cliente.nome.split(" ")[0];

  document.getElementById("perfil-nome-completo").textContent = cliente.nome;
  document.getElementById("perfil-cpf").textContent = cliente.cpf;
  document.getElementById("perfil-telefone").textContent = cliente.telefone;
  document.getElementById("perfil-email").textContent = cliente.email;
  document.getElementById("perfil-plano").textContent = cliente.plano;
  document.getElementById("perfil-status").textContent = cliente.status;
}
