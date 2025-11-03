// -----------------------------
// LOGIN
// -----------------------------
document.getElementById('btn-login').addEventListener('click', () => {
    const contacto = document.getElementById('login-contacto').value.trim();
    const senha = document.getElementById('login-password').value.trim();
    const msgElem = document.getElementById('mensagem-login');

    msgElem.textContent = "";
    msgElem.removeAttribute('data-i18n');

    if (!contacto || !senha) {
        msgElem.setAttribute('data-i18n', 'login.emptyFields');
        msgElem.textContent = "Por favor, preencha contacto e senha.";
        return;
    }

    fetch('http://localhost:8081/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contacto, senha })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            // Guardar dados do cliente
            localStorage.setItem('clienteId', data.cliente.id);
            localStorage.setItem('clienteNome', data.cliente.nome);

            // Redirecionar para página de pedidos
            window.location.href = 'pedido.html';
        } else {
            msgElem.setAttribute('data-i18n', 'login.invalidCredentials');
            msgElem.textContent = data.msg || "Erro no login.";
        }
    })
    .catch(err => {
        console.error('Erro no login:', err);
        msgElem.setAttribute('data-i18n', 'login.serverError');
        msgElem.textContent = "Erro de comunicação com o servidor.";
    });
});

// -----------------------------
// REGISTO
// -----------------------------
document.getElementById('btn-register').addEventListener('click', () => {
    const nome = document.getElementById('register-nome').value.trim();
    const contacto = document.getElementById('register-contacto').value.trim();
    const senha = document.getElementById('register-password').value.trim();
    const msgElem = document.getElementById('mensagem-registo');

    msgElem.textContent = "";
    msgElem.style.color = "red"; // cor padrão de erro
    msgElem.removeAttribute('data-i18n');

    if (!nome || !contacto || !senha) {
        msgElem.setAttribute('data-i18n', 'login.emptyFields');
        msgElem.textContent = "Por favor, preencha todos os campos.";
        return;
    }

    fetch('http://localhost:8081/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, contacto, senha })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            // Mostra mensagem de sucesso, sem login automático
            msgElem.style.color = "green";
            msgElem.setAttribute('data-i18n', 'login.registeredSuccess');
            msgElem.textContent = "Registo efetuado com sucesso! Já pode fazer login.";

            // Limpa campos do formulário (opcional)
            document.getElementById('register-nome').value = '';
            document.getElementById('register-contacto').value = '';
            document.getElementById('register-password').value = '';
        } else {
            msgElem.setAttribute('data-i18n', 'login.alreadyRegistered');
            msgElem.textContent = data.msg || "Erro no registo.";
        }
    })
    .catch(err => {
        console.error('Erro no registo:', err);
        msgElem.setAttribute('data-i18n', 'login.serverError');
        msgElem.textContent = "Erro de comunicação com o servidor.";
    });
});