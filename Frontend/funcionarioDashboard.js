// ---------------------
// Estado do login
// ---------------------
const isAdmin = sessionStorage.getItem('isAdmin') === 'true';

// ---------------------
// Inicialização da dashboard
// ---------------------
document.addEventListener('DOMContentLoaded', () => {
  if (isAdmin) {
    document.getElementById('admin-section').style.display = 'block';
  } else {
    document.getElementById('admin-section').style.display = 'none';
  }

  carregarDashboard();
  inicializarModais();

  // Botões clientes
  document.getElementById('btnProcurarCliente')?.addEventListener('click', procurarCliente);
  document.getElementById('btnLimparCliente')?.addEventListener('click', async () => {
    document.getElementById('inputContacto').value = '';
    await listarClientes();
  });
});

// ---------------------
// Carregar dados da dashboard
// ---------------------
async function carregarDashboard() {
  await listarPedidos();
  await listarClientes();
  if (isAdmin) await listarProdutos();
}

// ---------------------
// Pedidos
// ---------------------
async function listarPedidos() {
  try {
    const res = await fetch('http://localhost:8081/api/pedido');
    if (!res.ok) throw new Error('Erro ao buscar pedidos');
    const pedidos = await res.json();

    const tbody = document.querySelector('#pedidos-table tbody');
    tbody.innerHTML = '';

    pedidos.forEach(p => {
      const clienteNome = p.cliente?.nome || p.cliente_id || '—';
      const dataFormatada = new Date(p.dataPedido).toLocaleString('pt-PT');
      const totalFormatado = p.valorTotal ? p.valorTotal.toFixed(2) + ' €' : '';
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${p.id}</td><td>${clienteNome}</td><td>${dataFormatada}</td><td>${totalFormatado}</td><td>${p.observacoes || ''}</td>`;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
    alert('Erro ao carregar pedidos.');
  }
}

// ---------------------
// Clientes
// ---------------------
async function listarClientes() {
  try {
    const res = await fetch('http://localhost:8081/api/cliente');
    if (!res.ok) throw new Error('Erro ao buscar clientes');
    const clientes = await res.json();

    const tbody = document.querySelector('#clientes-table tbody');
    tbody.innerHTML = '';

    clientes.forEach(c => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${c.id}</td><td>${c.nome}</td><td>${c.contacto}</td>`;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
    alert('Erro ao carregar clientes.');
  }
}

async function procurarCliente() {
  const contacto = document.getElementById('inputContacto').value.trim();
  if (!contacto) return listarClientes();

  try {
    const res = await fetch(`http://localhost:8081/api/cliente/containing/${encodeURIComponent(contacto)}`);
    if (!res.ok) throw new Error('Erro ao buscar clientes');
    const clientes = await res.json();

    const tbody = document.querySelector('#clientes-table tbody');
    tbody.innerHTML = '';

    if (clientes.length === 0) {
      tbody.innerHTML = '<tr><td colspan="3" style="text-align:center;">Nenhum cliente encontrado</td></tr>';
      return;
    }

    clientes.forEach(c => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${c.id}</td><td>${c.nome}</td><td>${c.contacto}</td>`;
      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error(err);
    alert('Erro ao pesquisar clientes.');
  }
}

// ---------------------
// Dashboard Admin
// ---------------------
async function listarProdutos() { /* mesma lógica que antes */ }
function inicializarModais() { /* inicializa produtos, funcionários, relatórios apenas se isAdmin */ }

// ---------------------
// Logout
// ---------------------
function logout() {
  sessionStorage.clear();
  window.location.href = "funcionarioLogin.html";
}