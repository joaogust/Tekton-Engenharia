/**
 * Tekton Engenharia - Script Principal
 */

document.addEventListener('DOMContentLoaded', () => {
  // Atualiza automaticamente o ano no rodapé
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Estrutura preparada para:
  // 1. Rotação das imagens de fundo do Hero (assets/img/hero/)
  // 2. Menu mobile (hambúrguer)
  // 3. Acordeão da seção de Perguntas Frequentes (FAQ)
});
