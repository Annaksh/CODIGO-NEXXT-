// ==========================================
// LOGIN - NEXXT TELECOM
// ==========================================

const formularioLogin = document.getElementById("form-login");

formularioLogin.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const email = document.getElementById("email").value.trim().toLowerCase();

  const senha = document.getElementById("senha").value;
  const clienteSalvo = localStorage.getItem("clienteNexxt");
  if (!clienteSalvo) {
    alert("Nenhum cliente cadastrado. Faça seu cadastro primeiro.");
    return;
  }

  const cliente = JSON.parse(clienteSalvo);
  if (email === cliente.email && senha === cliente.senha) {
    localStorage.setItem("clienteLogado", "true");
    alert("Login realizado com sucesso!");
    window.location.href = "cliente.html";
  } else {
    alert("E-mail ou senha incorretos.");
  }
});
