// Selecionar formulário e mensagem
const form = document.getElementById('adminLoginForm');
const message = document.getElementById('message');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const senha = document.getElementById('senha').value.trim();

  if (!nome || !senha) {
    mostrarMensagem("Preencha nome e senha.");
    return;
  }

  try {
    const res = await fetch('http://localhost:8081/api/funcionario/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, senha, tipoLogin: 'admin' }) // força admin
    });

    const data = await res.json();

    if (!res.ok || !data.success) {
      throw new Error(data.message || 'Login falhou.');
    }

    // Guardar estado de admin
    sessionStorage.setItem('adminNome', nome);
    sessionStorage.setItem('isAdmin', 'true');

    // Redirecionar para dashboard do admin
    window.location.href = "adminDashboard.html";

  } catch (err) {
    console.error(err);
    mostrarMensagem(err.message);
  }
});

function mostrarMensagem(msg) {
  message.textContent = msg;
}