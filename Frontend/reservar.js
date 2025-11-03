document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('reserva-form');
  const msg = document.getElementById('mensagem-reserva');

  // Pega o idioma selecionado no index
  const idioma = localStorage.getItem('idioma') || 'pt';
  let traducoes = {};

  // --- Função para carregar traduções ---
  async function carregarTraducoes() {
    try {
      const res = await fetch('translations.json');
      if (!res.ok) throw new Error('Não foi possível carregar translations.json');
      const data = await res.json();

      traducoes = data[idioma]?.reserva || {};
    } catch (err) {
      console.error("Erro ao carregar traduções:", err);
    }
  }

  carregarTraducoes();

  // --- Função para mostrar mensagens ---
  function mostrarMensagem(texto, tipo) {
    msg.textContent = texto;
    msg.className = tipo; // 'success' ou 'error'
  }

  // --- Submissão do formulário ---
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = form.nome.value.trim();
    const numPessoas = form.numPessoas.value;
    const data = form.data.value;
    const hora = form.hora.value;

    // Verifica se traduções foram carregadas
    if (Object.keys(traducoes).length === 0) {
      mostrarMensagem("⚠️ Traduções ainda não carregadas. Tente novamente.", "error");
      return;
    }

    // Campos obrigatórios
    if (!nome || !numPessoas || !data || !hora) {
      mostrarMensagem(traducoes.emptyFields || "Por favor, preencha todos os campos.", "error");
      return;
    }

    // Validar data/hora futura
    const dataHoraReserva = new Date(`${data}T${hora}`);
    const agora = new Date();
    if (dataHoraReserva < agora) {
      mostrarMensagem(traducoes.invalidDate || "Não é possível reservar para uma data/hora passada.", "error");
      return;
    }

    // Formatar data para dd/mm/yyyy
    const [ano, mes, dia] = data.split('-');
    const dataFormatada = `${dia}/${mes}/${ano}`;

    // Mensagem de sucesso traduzida
    const sucessoTemplate = traducoes.success || "Reserva confirmada para {nome}, {numPessoas} pessoa(s) em {data} às {hora}.";
    const sucessoMsg = sucessoTemplate
      .replace('{nome}', nome)
      .replace('{numPessoas}', numPessoas)
      .replace('{data}', dataFormatada)
      .replace('{hora}', hora);

    mostrarMensagem(sucessoMsg, "success");

    form.reset();
  });
});