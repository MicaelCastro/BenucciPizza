document.addEventListener('DOMContentLoaded', async () => {
  // --- Traduções ---
  try {
    const res = await fetch('translations.json');
    if (!res.ok) throw new Error('Não foi possível carregar translations.json');
    const traducoes = await res.json();

    const lang = navigator.language.toLowerCase();
    const idioma = lang.startsWith('en') ? 'uk' : 'pt';

    function getTranslation(path, obj) {
      return path.split('.').reduce((acc, key) => {
        if (acc && acc[key] !== undefined) return acc[key];
        return null;
      }, obj);
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const chave = el.getAttribute('data-i18n');
      const textoTraduzido = getTranslation(chave, traducoes[idioma]);
      if (textoTraduzido) el.textContent = textoTraduzido;
      else console.warn(`Tradução não encontrada para chave: ${chave}`);
    });
  } catch (err) {
    console.error('Erro ao carregar ou aplicar traduções:', err);
  }

  // --- Map de imagens das pizzas ---
  const imagens = {
    "Margherita": "images/margherita.jpg",
    "Marinara": "images/marinara.jpg",
    "Quattro Formaggi": "images/quattroformaggi.jpg",
    "Prosciutto e Funghi": "images/prosciutto_funghi.jpg",
    "Diavola": "images/diavola.jpg",
    "Burrata": "images/burrata.jpg",
    "Pepperoni": "images/pepperoni.jpg",
    // adiciona mais conforme necessário
  };

  // --- Carregar produtos do backend ---
try {
  const res = await fetch('http://localhost:8081/api/produto');
  if (!res.ok) throw new Error('Não foi possível carregar os produtos do servidor');
  const produtos = await res.json();

  const tbody = document.querySelector('#tabela-produto tbody');
  tbody.innerHTML = ''; // limpa tabela antes de preencher

  produtos.forEach(produto => {
    const tr = document.createElement('tr');

    const tdNome = document.createElement('td');
    const tdDescricao = document.createElement('td');
    const tdPreco = document.createElement('td');
    const tdImagem = document.createElement('td');

    tdNome.textContent = produto.nome;
    tdDescricao.textContent = produto.descricao;
    tdPreco.textContent = parseFloat(produto.preco).toFixed(2);

      // --- Adicionar imagem ---
  const img = document.createElement('img');
  img.src = imagens[produto.nome] || "images/default.jpg"; // fallback se não existir imagem
  img.alt = `Imagem da ${produto.nome}`;
  img.classList.add('img-pizza');
  tdImagem.appendChild(img);

    tr.appendChild(tdNome);
    tr.appendChild(tdDescricao);
    tr.appendChild(tdPreco);
    tr.appendChild(tdImagem);
    tbody.appendChild(tr);
  });
} catch (err) {
  console.error('Erro ao carregar produtos do backend:', err);
  const tbody = document.querySelector('#tabela-produto tbody');
  tbody.innerHTML = '<tr><td colspan="4">Erro ao carregar a ementa.</td></tr>';
}
});