document.getElementById('funcionarioLoginForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const senha = document.getElementById('senha').value.trim();
  const tipoLogin = document.querySelector('input[name="tipoLogin"]:checked').value;

  if (!nome || !senha) {
    mostrarMensagem("Preencha nome e senha.");
    return;
  }

  try {
    const res = await fetch('http://localhost:8081/api/funcionario/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, senha, tipoLogin })
    });

    const data = await res.json();

    if (!res.ok || !data.success) {
      mostrarMensagem(data.message || "Nome ou senha inválidos");
      return;
    }

    // Guardar estado com base na resposta do servidor
    sessionStorage.setItem('funcionarioNome', nome);
    sessionStorage.setItem('isAdmin', data.isAdmin);

    // Redirecionar para dashboard
    window.location.href = "funcionarioDashboard.html";

  } catch (err) {
    console.error(err);
    mostrarMensagem("Erro ao conectar com o servidor.");
  }
});

function mostrarMensagem(msg) {
  const message = document.getElementById('message');
  message.textContent = msg;
}