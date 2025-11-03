let translations = {};                                               // Objeto que vai armazenar as traduções carregadas
const defaultLang = 'pt';                                            // Idioma padrão (português)



async function carregarTraducoes() {                                 // Função assíncrona para carregar o arquivo JSON com traduções
  try {
    const res = await fetch('translations.json');                    // Busca o arquivo JSON das traduções
    translations = await res.json();                                 // Converte resposta em objeto JSON
    iniciarIdioma();                                                 // Inicia configuração do idioma na página
  } catch (e) {
    console.error('Erro ao carregar traduções:', e);                 // Exibe erro no console caso falhe
  }
}


function iniciarIdioma() {                                          // Inicializa o idioma da página
  if (!localStorage.getItem('lang')) {                              // Se não existir um idioma salvo no localStorage, define o idioma padrão
    localStorage.setItem('lang', defaultLang);
  }
  aplicarIdioma(localStorage.getItem('lang'));                      // Aplica o idioma salvo no localStorage
  configurarBotoes();                                               // Configura os botões de seleção de idioma
}


function aplicarIdioma(lang) {                                      // Aplica o idioma selecionado à página
  
  document.querySelectorAll('[data-i18n]').forEach(elem => {        // Para cada elemento com atributo data-i18n, atualiza o texto correspondente
    const key = elem.getAttribute('data-i18n');                     // Obtém a chave da tradução (ex: "ementa.header")
    const partes = key.split('.');                                  // Divide a chave por níveis (ex: ["ementa", "header"])
    let texto = translations[lang];                                 // Obtém o objeto de traduções para o idioma selecionado

    
    partes.forEach(p => {                                           // Navega pelo objeto até encontrar o texto correspondente à chave
      texto = texto ? texto[p] : null;
    });

    if (texto) {                                                    // Se texto for encontrado
      if (elem.placeholder !== undefined && (elem.tagName === 'INPUT' || elem.tagName === 'TEXTAREA')) {
        // Se for um input ou textarea, atualiza placeholder
        elem.placeholder = texto;
      } else {
        // Senão, atualiza o conteúdo textual do elemento
        elem.textContent = texto;
      }
    }
  });


  document.documentElement.lang = lang;                             // Atualiza o atributo lang do elemento <html> para o idioma atual
  document.querySelectorAll('.lang-btn').forEach(btn => {           // Marca o botão do idioma ativo, adicionando ou removendo a classe 'active'
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}


function configurarBotoes() {                                      // Configura os botões de seleção de idioma para reagir a cliques
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;                               // Obtém o idioma do botão clicado
      localStorage.setItem('lang', lang);                          // Salva o idioma no localStorage
      aplicarIdioma(lang);                                         // Aplica o idioma selecionado na página      
      document.dispatchEvent(new CustomEvent('langChanged', { detail: { lang } }));        // Inicia evento customizado para notificar outras partes do app que o idioma mudou
    });
  });
}

document.addEventListener('DOMContentLoaded', carregarTraducoes);  // Ao carregar o conteúdo da página, inicia o processo de carregar traduções