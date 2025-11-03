// ---------------------
// Variáveis globais
// ---------------------
let clientesCache = []; // lista de clientes carregada do backend

// ---------------------
// Inicialização da dashboard
// ---------------------
document.addEventListener('DOMContentLoaded', () => {
  carregarDashboard();

  // Clientes
  document.getElementById('btnProcurarCliente').addEventListener('click', procurarCliente);
  document.getElementById('btnLimparCliente').addEventListener('click', () => {
    document.getElementById('inputContacto').value = '';
    mostrarClientes(clientesCache);
  });

  // Produtos (inline)
  document.getElementById('btnAdicionarProduto').addEventListener('click', adicionarProduto);

  // Inicializar modal de relatórios
  inicializarModais();
});

// ---------------------
// Carregar dados da dashboard
// ---------------------
async function carregarDashboard() {
  await listarPedidos();
  await listarClientes();
  await listarProdutos();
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

    clientesCache = clientes; // salva na cache local
    mostrarClientes(clientesCache);

  } catch (err) {
    console.error(err);
    alert('Erro ao carregar clientes.');
  }
}

function mostrarClientes(clientes) {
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
}

function procurarCliente() {
  const filtro = document.getElementById('inputContacto').value.trim().toLowerCase();

  if (!filtro) {
    mostrarClientes(clientesCache); // mostra todos
    return;
  }

  const resultados = clientesCache.filter(c =>
    c.contacto.toLowerCase().includes(filtro) ||
    (c.nome && c.nome.toLowerCase().includes(filtro))
  );

  mostrarClientes(resultados);
}

// ---------------------
// Produtos
// ---------------------
async function listarProdutos() {
  try {
    const res = await fetch('http://localhost:8081/api/produto');
    if (!res.ok) throw new Error('Erro ao buscar produtos');
    const produtos = await res.json();

    const tbody = document.querySelector('#produtos-table tbody');
    tbody.innerHTML = '';

    produtos.forEach(p => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${p.id}</td>
        <td>${p.nome}</td>
        <td>${p.preco.toFixed(2)} €</td>
        <td>${p.descricao}</td>        
      `;
      tbody.appendChild(tr);
    });

  } catch (err) {
    console.error(err);
    alert('Erro ao carregar produtos.');
  }
}

async function adicionarProduto() {
  const nome = document.getElementById('produtoNome').value.trim();
  const preco = parseFloat(document.getElementById('produtoPreco').value);
  const descricao = document.getElementById('produtoDescricao').value.trim();

  if (!nome || isNaN(preco)) return alert('Preencha nome e preço');

  await fetch('http://localhost:8081/api/produto', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, preco, descricao })
  });

  document.getElementById('produtoNome').value = '';
  document.getElementById('produtoPreco').value = '';
  document.getElementById('produtoDescricao').value = '';
  await listarProdutos();
}

// ---------------------
// Relatórios CSV
// ---------------------
document.getElementById('gerarRelatorioModal').addEventListener('click', gerarRelatorio);

async function gerarRelatorio() {
  const dataInicio = document.getElementById('dataInicioModal').value;
  const dataFim = document.getElementById('dataFimModal').value;
  const erroEl = document.getElementById('erroRelatorio');

  erroEl.textContent = '';
  erroEl.style.display = 'block';

  if (!dataInicio || !dataFim) {
    erroEl.textContent = 'Por favor selecione as datas de início e fim.';
    return;
  }

  const [diaI, mesI, anoI] = dataInicio.split('/');
  const [diaF, mesF, anoF] = dataFim.split('/');
  const inicioDate = new Date(+anoI, +mesI - 1, +diaI);
  const fimDate = new Date(+anoF, +mesF - 1, +diaF);

  if (fimDate < inicioDate) {
    erroEl.textContent = 'A data final não pode ser anterior à data inicial.';
    return;
  }

  try {
    const inicioISO = `${anoI}-${mesI}-${diaI}`;
    const fimISO = `${anoF}-${mesF}-${diaF}`;

    const res = await fetch(`http://localhost:8081/api/pedido?dataInicio=${inicioISO}&dataFim=${fimISO}`);
    if (!res.ok) throw new Error('Erro ao buscar pedidos para o relatório.');
    const pedidos = await res.json();

    if (pedidos.length === 0) {
      erroEl.textContent = 'Nenhum pedido encontrado neste período.';
      return;
    }

    // Criar CSV com ponto e vírgula e BOM UTF-8
let csvContent = 'ID;Cliente;Data;Total;Observações\n';
let totalFaturacao = 0;
const clientesSet = new Set();

pedidos.forEach(p => {
  const clienteNome = p.cliente?.nome || p.cliente_id || '';
  const dataFormatada = new Date(p.dataPedido).toLocaleString('pt-PT');
  const totalFormatado = p.valorTotal ? p.valorTotal.toFixed(2) : '0.00';
  totalFaturacao += parseFloat(totalFormatado);
  clientesSet.add(clienteNome);
  const observacoes = p.observacoes ? p.observacoes.replace(/;/g, ',') : '';
  csvContent += `${p.id};${clienteNome};${dataFormatada};${totalFormatado};${observacoes}\n`;
});

// Calcular resumo
const totalPedidos = pedidos.length;
const ticketMedio = totalFaturacao / totalPedidos;
const clientesDistintos = clientesSet.size;

// Adicionar resumo no final do CSV
csvContent += `\nTotal de Pedidos;${totalPedidos}\n`;
csvContent += `Facturação Total;${totalFaturacao.toFixed(2)} €\n`;
csvContent += `Ticket Médio;${ticketMedio.toFixed(2)} €\n`;
csvContent += `Clientes Distintos;${clientesDistintos}\n`;

const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
const link = document.createElement('a');
link.href = URL.createObjectURL(blob);
link.download = `relatorio_pedidos_${inicioISO}_a_${fimISO}.csv`;
link.click();

    document.getElementById('modalRelatorio').style.display = 'none';
  } catch (err) {
    console.error(err);
    erroEl.textContent = 'Erro ao gerar relatório.';
  }
}

// ---------------------
// Inicialização de modais
// ---------------------
function inicializarModais() {
  const modalRelatorio = document.getElementById('modalRelatorio');
  document.getElementById('abrirModalRelatorio').addEventListener('click', () => modalRelatorio.style.display = 'block');
  modalRelatorio.querySelector('.close').addEventListener('click', () => modalRelatorio.style.display = 'none');

  flatpickr("#dataInicioModal", { dateFormat: "d/m/Y" });
  flatpickr("#dataFimModal", { dateFormat: "d/m/Y" });
}

// ---------------------
// Logout
// ---------------------
function logout() {
  sessionStorage.clear();
  window.location.href = "adminLogin.html";
}