document.addEventListener('DOMContentLoaded', () => {
  // =======================================================
  // Recuperar dados do pedido
  // =======================================================
  const pedido = JSON.parse(localStorage.getItem('ultimoPedido'));
  const clienteNome = localStorage.getItem('clienteNome') || "Cliente";

  const listaPizzasElem = document.getElementById('lista-pizzas-resumo');
  const totalLabelElem = document.querySelector('[data-i18n="resumo.total"]');
  const totalValueElem = document.getElementById('total-preco-resumo');
  const observacoesLabelElem = document.querySelector('[data-i18n="resumo.notes"]');
  const observacoesValueElem = document.getElementById('observacoes-resumo');
  const mensagemElem = document.getElementById('mensagem-confirmacao');
  const selectMetodo = document.getElementById('metodo-pagamento');
  const saudacaoElem = document.getElementById('saudacao-cliente');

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
    // Apenas traduz os rótulos
    totalLabelElem.textContent = traduzirChave('resumo.total');
    observacoesLabelElem.textContent = traduzirChave('resumo.notes');
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const fullKey = el.getAttribute('data-i18n');
      // Outros rótulos (botão, método de pagamento, título) podem ser traduzidos
      if (!['resumo.total','resumo.notes'].includes(fullKey)) {
        el.textContent = traduzirChave(fullKey);
      }
    });
  }

  // =======================================================
  // Saudação do cliente (nome + frase traduzida)
  // =======================================================
  const nomeElem = document.createElement('h2');
  nomeElem.textContent = clienteNome;
  saudacaoElem.appendChild(nomeElem);

  const resumoElem = document.createElement('p');
  resumoElem.setAttribute('data-i18n', 'resumo.hereIsSummary');
  resumoElem.textContent = traduzirChave('resumo.hereIsSummary');
  saudacaoElem.appendChild(resumoElem);

  // =======================================================
  // Preencher lista de pizzas e calcular total
  // =======================================================
  let total = 0;

  pedido.itens.forEach((item, i) => {
  const p = document.createElement('p');
  p.textContent = `${i + 1}. ${item.nome} – €${item.preco.toFixed(2)}`;
  listaPizzasElem.appendChild(p);
  total += item.preco;
});

  totalValueElem.textContent = `€${total.toFixed(2)}`;
  observacoesValueElem.textContent = pedido.observacoes || '—';

  // =======================================================
  // Botão de pagamento
  // =======================================================
  const botaoPagamento = document.getElementById('efetuar-pagamento');
  botaoPagamento.addEventListener('click', () => {
    const metodo = selectMetodo.value;

    // Bloquear botão e mostrar processamento
    botaoPagamento.disabled = true;
    botaoPagamento.textContent = traduzirChave('resumo.processing');

    setTimeout(() => {
      // Mostrar mensagem de sucesso
      mensagemElem.textContent = traduzirChave('resumo.paymentSuccess');

      // Criar botão "Voltar ao início"
      const voltarBtn = document.createElement('button');
      voltarBtn.textContent = traduzirChave('resumo.backToHome');
      voltarBtn.style.marginTop = "10px";
      voltarBtn.addEventListener('click', () => {
        window.location.href = "index.html";
      });

      mensagemElem.appendChild(document.createElement('br'));
      mensagemElem.appendChild(voltarBtn);

      // Guardar método de pagamento e limpar pedido
      pedido.metodoPagamento = metodo;
      localStorage.removeItem('ultimoPedido');
    }, 1500);
  });

  // =======================================================
  // Aplicar traduções
  // =======================================================
  aplicarI18n();

  // =======================================================
  // Atualizar traduções se a língua mudar
  // =======================================================
  document.addEventListener('langChanged', () => {
    aplicarI18n();
  });
});