/**
 * Tekton Engenharia — Interações (design-taste-frontend)
 * Micro-interações discretas, peek-list fotográfica, word-highlight e validação acessível.
 */

document.addEventListener('DOMContentLoaded', () => {
  initCurrentYear();
  initMobileSheet();
  initServicesPeekList();
  initSegmentsScope();
  initFaqAccordion();
  initWordHighlightMoment();
  initQuoteForm();
  initMobileActionBar();
  initActiveNavSection();
  initNavScrollState();
});

/* 2b. Estado de rolagem do header (.is-scrolled) */
function initNavScrollState() {
  const nav = document.getElementById('topo');
  if (!nav) return;
  const update = () => nav.classList.toggle('is-scrolled', window.scrollY > 16);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* 1. Ano atual no rodapé */
function initCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* 2. Menu mobile em gaveta lateral (drawer) */
function initMobileSheet() {
  const toggleBtn = document.getElementById('menu-toggle');
  const navSheet = document.getElementById('main-nav');
  const navBackdrop = document.getElementById('nav-backdrop');
  if (!toggleBtn || !navSheet) return;

  const setOpen = (open) => {
    navSheet.classList.toggle('is-open', open);
    if (navBackdrop) {
      navBackdrop.classList.toggle('is-open', open);
    }
    document.body.classList.toggle('nav-locked', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
  };

  toggleBtn.addEventListener('click', () => {
    setOpen(!navSheet.classList.contains('is-open'));
  });

  if (navBackdrop) {
    navBackdrop.addEventListener('click', () => setOpen(false));
  }

  navSheet.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navSheet.classList.contains('is-open')) {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

/* 3. Momento 1: Peek-List de Serviços.
   Desktop: lista interativa + painel fotográfico (tablist).
   Mobile (<= 767px): Accordion — painéis são movidos para dentro de cada item (progressive disclosure). */
function initServicesPeekList() {
  const host = document.querySelector('[data-peek]');
  if (!host) return;

  const list = host.querySelector('.rows');
  const stage = host.querySelector('.peek-stage');
  const items = Array.from(host.querySelectorAll('[data-peek-to]'));
  const panels = Array.from(host.querySelectorAll('[data-peek-for]'));
  if (!list || !stage || !items.length || !panels.length) return;

  const panelOf = (key) => panels.find((p) => p.getAttribute('data-peek-for') === key);
  const mq = window.matchMedia('(max-width: 767px)');
  let accordion = false;

  /* ---- Desktop: troca imediata de fotografia ---- */
  const activate = (key) => {
    items.forEach((item) => {
      const isMatch = item.getAttribute('data-peek-to') === key;
      item.classList.toggle('is-on', isMatch);
      item.setAttribute('aria-selected', String(isMatch));
    });
    panels.forEach((panel) => {
      const isMatch = panel.getAttribute('data-peek-for') === key;
      panel.classList.toggle('is-on', isMatch);
      panel.hidden = !isMatch;
    });
  };

  /* ---- Mobile: accordion (key = null recolhe tudo) ---- */
  const setOpen = (key) => {
    items.forEach((item) => {
      const open = item.getAttribute('data-peek-to') === key;
      item.classList.toggle('is-on', open);
      item.querySelector('.rows__top').setAttribute('aria-expanded', String(open));
      const panel = panelOf(item.getAttribute('data-peek-to'));
      if (panel) panel.hidden = !open;
    });
  };

  const toggleAccordion = (item) => {
    const key = item.getAttribute('data-peek-to');
    const wasOpen = item.classList.contains('is-on');
    setOpen(wasOpen ? null : key);
    if (!wasOpen) {
      requestAnimationFrame(() => {
        const offset = (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav'), 10) || 60) + 12;
        const top = item.getBoundingClientRect().top;
        if (top < offset) {
          window.scrollTo({ top: window.scrollY + top - offset, behavior: 'smooth' });
        }
      });
    }
  };

  const enterAccordion = () => {
    accordion = true;
    host.classList.add('is-accordion');
    list.removeAttribute('role');
    items.forEach((item) => {
      const key = item.getAttribute('data-peek-to');
      const panel = panelOf(key);
      const head = item.querySelector('.rows__top');
      item.removeAttribute('role');
      item.removeAttribute('tabindex');
      item.removeAttribute('aria-selected');
      item.removeAttribute('aria-controls');
      head.setAttribute('role', 'button');
      head.setAttribute('tabindex', '0');
      if (panel) {
        head.setAttribute('aria-controls', panel.id);
        panel.removeAttribute('role');
        item.appendChild(panel);
      }
    });
    setOpen(null);
  };

  const exitAccordion = () => {
    accordion = false;
    host.classList.remove('is-accordion');
    list.setAttribute('role', 'tablist');
    items.forEach((item) => {
      const key = item.getAttribute('data-peek-to');
      const panel = panelOf(key);
      const head = item.querySelector('.rows__top');
      head.removeAttribute('role');
      head.removeAttribute('tabindex');
      head.removeAttribute('aria-expanded');
      head.removeAttribute('aria-controls');
      item.setAttribute('role', 'tab');
      item.setAttribute('tabindex', '0');
      if (panel) {
        item.setAttribute('aria-controls', panel.id);
        panel.setAttribute('role', 'tabpanel');
        stage.appendChild(panel);
      }
    });
    activate(items[0].getAttribute('data-peek-to'));
  };

  items.forEach((item) => {
    const key = item.getAttribute('data-peek-to');
    const head = item.querySelector('.rows__top');

    item.addEventListener('mouseenter', () => { if (!accordion) activate(key); });
    item.addEventListener('focus', () => { if (!accordion) activate(key); });
    item.addEventListener('click', () => { if (!accordion) activate(key); });
    item.addEventListener('keydown', (e) => {
      if (accordion) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate(key);
      }
    });

    head.addEventListener('click', () => { if (accordion) toggleAccordion(item); });
    head.addEventListener('keydown', (e) => {
      if (!accordion) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleAccordion(item);
      }
    });
  });

  document.querySelectorAll('[data-select-peek]').forEach((link) => {
    link.addEventListener('click', () => {
      const key = link.getAttribute('data-select-peek');
      if (!key) return;
      if (accordion) setOpen(key);
      else activate(key);
    });
  });

  const sync = () => {
    if (mq.matches && !accordion) enterAccordion();
    else if (!mq.matches && accordion) exitAccordion();
  };
  if (mq.addEventListener) mq.addEventListener('change', sync);
  else mq.addListener(sync);
  sync();
}

/* 3b. Segmentos: toggle "Ver escopo" (todos os breakpoints; painel expansível .matrix-4__panel) */
function initSegmentsScope() {
  const matrix = document.querySelector('.matrix-4');
  if (!matrix) return;
  matrix.classList.add('is-enhanced');

  matrix.querySelectorAll('[data-scope-toggle]').forEach((btn) => {
    const label = btn.querySelector('[data-scope-label]');
    btn.addEventListener('click', () => {
      const cell = btn.closest('.matrix-4__cell');
      const open = !cell.classList.contains('is-open');
      cell.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Ocultar escopo' : 'Ver escopo';
    });
  });
}

/* 4. Momento 2: Word-Highlight na declaração técnica (respeita prefers-reduced-motion) */
function initWordHighlightMoment() {
  const el = document.querySelector('[data-word-highlight]');
  if (!el) return;

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  const wrapWords = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.textContent.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const span = document.createElement('span');
          span.className = 'wh-word';
          span.textContent = part;
          frag.appendChild(span);
        }
      });
      return frag;
    }
    if (node.nodeType === Node.ELEMENT_NODE) {
      const clone = node.cloneNode(false);
      Array.from(node.childNodes).forEach((child) => {
        clone.appendChild(wrapWords(child));
      });
      return clone;
    }
    return node.cloneNode(true);
  };

  const rebuilt = document.createDocumentFragment();
  Array.from(el.childNodes).forEach((child) => {
    rebuilt.appendChild(wrapWords(child));
  });
  el.textContent = '';
  el.appendChild(rebuilt);

  const words = Array.from(el.querySelectorAll('.wh-word'));
  if (!words.length) return;

  el.classList.add('is-ready');

  const updateHighlight = () => {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const start = vh * 0.94;
    const end = vh * 0.55;
    const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
    const litCount = Math.round(progress * words.length);

    words.forEach((w, idx) => {
      w.classList.toggle('is-lit', idx < litCount);
    });
  };

  window.addEventListener('scroll', updateHighlight, { passive: true });
  window.addEventListener('resize', updateHighlight, { passive: true });
  updateHighlight();
}

/* 5. Validação acessível do formulário de orçamento (system.md Forms) + WhatsApp */
function initQuoteForm() {
  const form = document.getElementById('quote-form');
  if (!form) return;

  const statusEl = form.querySelector('[data-form-status]');
  const checks = [
    { field: form.querySelector('#nome'), error: form.querySelector('#erro-nome') },
    { field: form.querySelector('#telefone'), error: form.querySelector('#erro-telefone') },
    { field: form.querySelector('#segmento'), error: form.querySelector('#erro-segmento') },
    { field: form.querySelector('#servico'), error: form.querySelector('#erro-servico') },
  ];

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let firstInvalid = null;
    let invalidCount = 0;

    checks.forEach(({ field, error }) => {
      if (!field || !error) return;
      const valid = Boolean(field.value && field.value.trim());
      if (!valid) {
        field.setAttribute('aria-invalid', 'true');
        error.hidden = false;
        invalidCount += 1;
        if (!firstInvalid) firstInvalid = field;
      } else {
        field.removeAttribute('aria-invalid');
        error.hidden = true;
      }
    });

    if (invalidCount > 0) {
      if (statusEl) {
        statusEl.textContent =
          invalidCount === 1
            ? 'Preencha o campo obrigatório destacado acima.'
            : `Preencha os ${invalidCount} campos obrigatórios destacados acima.`;
      }
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if (statusEl) {
      statusEl.textContent = 'Redirecionando para o atendimento técnico no WhatsApp...';
    }

    const nome = form.nome.value.trim();
    const telefone = form.telefone.value.trim();
    const segmento = form.segmento.value;
    const servico = form.servico.value;
    const mensagem = form.mensagem.value.trim();

    const texto = [
      'Olá, equipe Tekton Engenharia! Gostaria de solicitar um orçamento:',
      '',
      `*Nome:* ${nome}`,
      `*Telefone:* ${telefone}`,
      `*Segmento:* ${segmento}`,
      `*Serviço:* ${servico}`,
      mensagem ? `*Resumo:* ${mensagem}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/5511978488498?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

/* 6. Barra de ação mobile: oculta quando o CTA do Hero ou a seção de contato já estão na tela */
function initMobileActionBar() {
  const bar = document.getElementById('mobile-actionbar');
  const hero = document.getElementById('hero');
  const contact = document.getElementById('contato');
  if (!bar || !hero || !contact || !('IntersectionObserver' in window)) return;

  let heroOnScreen = true;
  let contactOnScreen = false;

  const sync = () => {
    const hide = heroOnScreen || contactOnScreen;
    bar.classList.toggle('is-hidden', hide);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.target === hero) heroOnScreen = entry.isIntersecting;
        if (entry.target === contact) contactOnScreen = entry.isIntersecting;
      });
      sync();
    },
    { threshold: 0.15 }
  );

  observer.observe(hero);
  observer.observe(contact);
  sync();
}

/* 7. Destaque da seção atual no menu de navegação */
function initActiveNavSection() {
  const links = document.querySelectorAll('.nav__link[href^="#"]');
  if (!links.length || !('IntersectionObserver' in window)) return;

  const targets = Array.from(links)
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  const visibleIds = new Set();

  const updateLinks = () => {
    const activeTarget = targets.find((t) => visibleIds.has(t.id));
    const activeHref = activeTarget ? `#${activeTarget.id}` : null;

    links.forEach((link) => {
      if (activeHref && link.getAttribute('href') === activeHref) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleIds.add(entry.target.id);
        } else {
          visibleIds.delete(entry.target.id);
        }
      });
      updateLinks();
    },
    { rootMargin: '-30% 0px -55% 0px' }
  );

  targets.forEach((t) => observer.observe(t));
}

/* 3c. FAQ: accordion acessível (um aberto por vez; setas/Home/End navegam) */
function initFaqAccordion() {
  const faq = document.querySelector('.faq-open');
  if (!faq) return;
  const items = Array.from(faq.querySelectorAll('.faq-open__item'));
  const buttons = items.map((it) => it.querySelector('.faq-open__btn'));
  faq.classList.add('is-enhanced');

  const setOpen = (item, open) => {
    item.classList.toggle('is-open', open);
    item.querySelector('.faq-open__btn').setAttribute('aria-expanded', String(open));
  };

  items.forEach((item, i) => {
    buttons[i].addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      items.forEach((other) => setOpen(other, false));
      if (willOpen) setOpen(item, true);
    });
    buttons[i].addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowDown') next = (i + 1) % buttons.length;
      else if (e.key === 'ArrowUp') next = (i - 1 + buttons.length) % buttons.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = buttons.length - 1;
      if (next !== null) {
        e.preventDefault();
        buttons[next].focus();
      }
    });
  });
}
