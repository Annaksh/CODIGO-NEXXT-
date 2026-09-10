// ==========================================
// ÁREA DO CLIENTE - NEXXT TELECOM
// ==========================================

const clienteSalvo = localStorage.getItem("clienteNexxt");
const clienteLogado = localStorage.getItem("clienteLogado");

// Impede o acesso sem login
if (!clienteSalvo || clienteLogado !== "true") {
  alert("Faça login para acessar a Área do Cliente.");
  window.location.href = "login.html";
} else {
  const cliente = JSON.parse(clienteSalvo);

  const nomeCliente = document.getElementById("nome-cliente");
  const planoCliente = document.getElementById("plano-cliente");
  const statusCliente = document.getElementById("status-cliente");

  if (nomeCliente) {
    const primeiroNome = cliente.nome.split(" ")[0];
    nomeCliente.textContent = primeiroNome;
  }

  if (planoCliente) {
    planoCliente.textContent = cliente.plano;
  }

  if (statusCliente) {
    statusCliente.textContent = cliente.status;
  }
}

const botaoSair = document.getElementById("btn-sair");

if (botaoSair) {
  botaoSair.addEventListener("click", function (evento) {
    evento.preventDefault();

    localStorage.removeItem("clienteLogado");

    window.location.href = "login.html";
  });
}
