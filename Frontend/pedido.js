document.addEventListener('DOMContentLoaded', async () => {
  // =======================================================
  // Variáveis globais
  // =======================================================
  let pizzasData = [];            // Pizzas carregadas do backend
  const pizzasSelecionadas = [];  // Pizzas escolhidas pelo cliente
  const clienteId = localStorage.getItem('clienteId');
  const clienteNome = localStorage.getItem('clienteNome') || "Cliente";

  const msgElem = document.getElementById('mensagem-confirmacao');
  const selectPizza = document.getElementById('select-pizza');
  const saudacaoElem = document.getElementById('saudacao-cliente');

  // =======================================================
  // Saudação: nome + frase traduzível
  // =======================================================
  saudacaoElem.innerHTML = '';

  const nomeElem = document.createElement('h2');
  nomeElem.textContent = clienteNome;
  saudacaoElem.appendChild(nomeElem);

  const fraseElem = document.createElement('p');
  fraseElem.setAttribute('data-i18n', 'pedido.greetingText'); 
  saudacaoElem.appendChild(fraseElem);

  // =======================================================
  // Funções de tradução
  // =======================================================
  function traduzirChave(fullKey, vars = {}) {
    const lang = localStorage.getItem('lang') || 'pt';
    const keyParts = fullKey.split('.');
    let texto = translations[lang];

    keyParts.forEach(part => {
      texto = texto ? texto[part] : null;
    });

    if (!texto) return fullKey;

    Object.keys(vars).forEach(k => {
      texto = texto.replaceAll(`{{${k}}}`, vars[k]);
    });

    return texto;
  }

  function aplicarI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const fullKey = el.getAttribute('data-i18n'); 
      const texto = traduzirChave(fullKey);

      // Atualiza placeholder se for input ou textarea
      if ((el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && el.placeholder !== undefined) {
        el.placeholder = texto;
      } else {
        el.textContent = texto;
      }
    });

  // Atualizar frase de saudação
    if (fraseElem) fraseElem.textContent = traduzirChave('pedido.greetingText');
  }

  // =======================================================
  // Aplicar traduções inicialmente
  // =======================================================
  aplicarI18n();

  // =======================================================
  // Carregar pizzas do backend
  // =======================================================
  async function carregarPizzas() {
    try {
      const res = await fetch('http://localhost:8081/api/produto');
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

      pizzasData = await res.json();
      pizzasData.forEach(pizza => {
        const option = document.createElement('option');
        option.value = pizza.id;
        option.textContent = `${pizza.nome} – €${pizza.preco.toFixed(2)}`;
        selectPizza.appendChild(option);
      });
    } catch (err) {
      console.error('Erro ao carregar pizzas:', err);
      msgElem.setAttribute('data-i18n', 'pedido.loadPizzasError');
      msgElem.textContent = traduzirChave('pedido.loadPizzasError');
    }
  }

  await carregarPizzas();

  // =======================================================
  // Atualizar lista de pizzas selecionadas e total
  // =======================================================
  function atualizarListaPizzas() {
    const lista = document.getElementById('lista-pizzas-selecionadas');
    lista.innerHTML = '';

    let total = 0;
    pizzasSelecionadas.forEach((pizza, i) => {
      const li = document.createElement('li');
      li.textContent = `${pizza.nome} – €${pizza.preco.toFixed(2)}`;

      const btnRemover = document.createElement('button');
      btnRemover.textContent = 'X';
      btnRemover.style.marginLeft = '10px';
      btnRemover.addEventListener('click', () => {
        pizzasSelecionadas.splice(i, 1);
        atualizarListaPizzas();
      });

      li.appendChild(btnRemover);
      lista.appendChild(li);

      total += pizza.preco;
    });

    const totalElem = document.getElementById('total-preco');
    totalElem.setAttribute('data-i18n', 'pedido.totalPrice');
    totalElem.textContent = `${traduzirChave('pedido.totalPrice')}: €${total.toFixed(2)}`;
  }

  // =======================================================
  // Adicionar pizza selecionada
  // =======================================================
  document.getElementById('adicionar-pizza').addEventListener('click', () => {
    const pizzaId = parseInt(selectPizza.value);
    if (!pizzaId) {
      msgElem.setAttribute('data-i18n', 'pedido.choosePizzaFirst');
      msgElem.textContent = traduzirChave('pedido.choosePizzaFirst');
      return;
    }

    const pizzaObj = pizzasData.find(p => p.id === pizzaId);
    if (!pizzaObj) {
      msgElem.setAttribute('data-i18n', 'pedido.pizzaNotFound');
      msgElem.textContent = traduzirChave('pedido.pizzaNotFound');
      return;
    }

    pizzasSelecionadas.push(pizzaObj);
    atualizarListaPizzas();
  });

  // =======================================================
  // Envio do pedido para o backend
  // =======================================================
  const form = document.getElementById('form-pedido');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msgElem.textContent = '';

    if (pizzasSelecionadas.length === 0) {
      msgElem.setAttribute('data-i18n', 'pedido.addAtLeastOnePizza');
      msgElem.textContent = traduzirChave('pedido.addAtLeastOnePizza');
      return;
    }

    const observacoes = form.observacoes ? form.observacoes.value.trim() : "";
    const total = pizzasSelecionadas.reduce((acc, p) => acc + p.preco, 0);

    const itens = pizzasSelecionadas.map(p => ({
      produtoId: p.id,
      nome: p.nome,
      quantidade: 1,
      preco: p.preco
    }));

    const novoPedido = {
      clienteId: parseInt(clienteId),
      observacoes,
      total,
      itens
    };

    try {
      const res = await fetch('http://localhost:8081/api/pedido', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novoPedido)
      });

      const data = await res.json();
      if (res.ok && data) {
        localStorage.setItem('ultimoPedido', JSON.stringify({
          itens, total, observacoes, clienteNome, metodoPagamento: ""
        }));
        window.location.href = 'resumoPedido.html';
      } else {
        msgElem.setAttribute('data-i18n', 'pedido.sendOrderError');
        msgElem.textContent = traduzirChave('pedido.sendOrderError');
      }
    } catch (err) {
      console.error('Erro ao enviar pedido:', err);
      msgElem.setAttribute('data-i18n', 'pedido.sendOrderError');
      msgElem.textContent = traduzirChave('pedido.sendOrderError');
    }
  });

  // =======================================================
  // Mostrar pedidos anteriores
  // =======================================================
  async function mostrarPedidos() {
    const lista = document.getElementById('lista-pedidos');
    if (!lista || !clienteId) return;

    try {
      const res = await fetch(`http://localhost:8081/api/pedido/cliente/${clienteId}`);
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

      const pedidos = await res.json();
      lista.innerHTML = '';

      if (!pedidos || pedidos.length === 0) {
        lista.setAttribute('data-i18n', 'pedido.noPreviousOrders');
        lista.innerHTML = `<li>${traduzirChave('pedido.noPreviousOrders')}</li>`;
        return;
      }

      pedidos.forEach((pedido, i) => {
        const li = document.createElement('li');
        const nomesPizzas = pedido.itens.map(it => {
          const pizza = pizzasData.find(p => p.id === it.produtoId);
          return pizza ? pizza.nome : 'Pizza desconhecida';
        });
        li.textContent = `${i + 1}. ${clienteNome} pediu: ${nomesPizzas.join(', ')} - ${traduzirChave('pedido.totalPrice')}: €${pedido.total.toFixed(2)}`;
        lista.appendChild(li);
      });
    } catch (err) {
      console.error('Erro ao carregar pedidos:', err);
      msgElem.setAttribute('data-i18n', 'pedido.loadPreviousOrdersError');
      msgElem.textContent = traduzirChave('pedido.loadPreviousOrdersError');
    }
  }

  await mostrarPedidos();

  // =======================================================
  // LogOut
  // =======================================================
  document.getElementById('btn-logout').addEventListener('click', () => {
    localStorage.removeItem('clienteId');
    localStorage.removeItem('clienteNome');
    localStorage.removeItem('ultimoPedido');
    window.location.href = 'login.html';
  });

  // =======================================================
  // Atualizar traduções se a língua mudar
  // =======================================================
  document.addEventListener('langChanged', () => {
    aplicarI18n();
    atualizarListaPizzas();
    mostrarPedidos();
  });
});