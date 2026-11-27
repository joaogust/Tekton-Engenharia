/**
 * Tekton Engenharia — Interações da Landing Page
 */

document.addEventListener('DOMContentLoaded', () => {
  initCurrentYear();
  initHeaderScroll();
  initMobileMenu();
  initHeroBackgroundRotation();
  initFaqAccordion();
  initQuoteForm();
  initScrollReveal();
});

/* 1. Ano dinâmico no rodapé */
function initCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* 2. Efeito de sombra no cabeçalho ao rolar */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* 3. Menu Mobile responsivo */
function initMobileMenu() {
  const toggleBtn = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  if (!toggleBtn || !nav) return;

  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-label', 'Abrir menu de navegação');
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

/* 4. Rotação automática de imagens de fundo do Hero (a cada 3 segundos)
      Verifica quais arquivos existem em assets/img/hero/ antes de alternar */
function initHeroBackgroundRotation() {
  const heroBg = document.getElementById('hero-bg');
  if (!heroBg) return;

  const candidates = [
    'assets/img/hero/imagem_fundo.jpg',
    'assets/img/hero/imagem_fundo1.jpg',
    'assets/img/hero/imagem_fundo2.jpg',
    'assets/img/hero/imagem_fundo3.jpg',
    'assets/img/hero/imagem_fundo4.jpg',
    'assets/img/hero/imagem_fundo1.png',
    'assets/img/hero/imagem_fundo2.png',
    'assets/img/hero/imagem_fundo3.png',
    'assets/img/hero/imagem_fundo4.png',
  ];

  const availableImages = [];

  Promise.all(
    candidates.map(
      (src) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            availableImages.push(src);
            resolve();
          };
          img.onerror = () => resolve();
          img.src = src;
        })
    )
  ).then(() => {
    if (availableImages.length <= 1) return;

    let currentIndex = 0;
    setInterval(() => {
      currentIndex = (currentIndex + 1) % availableImages.length;
      heroBg.style.backgroundImage = `url('${availableImages[currentIndex]}')`;
    }, 3000);
  });
}

/* 5. Acordeão acessível para Perguntas Frequentes (FAQ) */
function initFaqAccordion() {
  const buttons = document.querySelectorAll('.faq-question');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';

      // Fecha todos os outros itens
      buttons.forEach((otherBtn) => {
        otherBtn.setAttribute('aria-expanded', 'false');
        const otherAnswer = otherBtn.nextElementSibling;
        if (otherAnswer) otherAnswer.classList.remove('is-open');
      });

      // Alterna o item clicado
      if (!isExpanded) {
        btn.setAttribute('aria-expanded', 'true');
        const answer = btn.nextElementSibling;
        if (answer) answer.classList.add('is-open');
      }
    });
  });
}

/* 6. Formulário de Orçamento -> Encaminha mensagem estruturada ao WhatsApp */
function initQuoteForm() {
  const form = document.getElementById('quote-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = form.nome.value.trim();
    const telefone = form.telefone.value.trim();
    const segmento = form.segmento.value;
    const servico = form.servico.value;
    const mensagem = form.mensagem.value.trim();

    if (!nome || !telefone || !segmento || !servico) {
      form.reportValidity();
      return;
    }

    const texto = [
      'Olá, equipe Tekton Engenharia! Gostaria de solicitar um orçamento:',
      '',
      `*Nome:* ${nome}`,
      `*Telefone:* ${telefone}`,
      `*Segmento:* ${segmento}`,
      `*Serviço:* ${servico}`,
      mensagem ? `*Detalhes:* ${mensagem}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = `https://wa.me/5511978488498?text=${encodeURIComponent(texto)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}

/* 7. Animação sutil de revelação ao rolar a página */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}
