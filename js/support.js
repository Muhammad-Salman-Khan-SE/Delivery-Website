/**
 * Support page: FAQ accordion (single-open), topic-card filtering of
 * the FAQ list, and lightweight feedback on the search form / live
 * chat button, since neither has a real backend in this demo.
 */
(function () {
  /* ---------- FAQ accordion ---------- */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-item__question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((i) => {
        i.classList.remove('is-open');
        i.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Topic filtering ---------- */
  const topicCards = document.querySelectorAll('.topic-card');
  const faqEmpty = document.getElementById('faq-empty');

  topicCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      const filter = card.getAttribute('data-filter');
      if (!filter) return;
      e.preventDefault();

      let visibleCount = 0;
      faqItems.forEach((item) => {
        const match = item.getAttribute('data-topic') === filter;
        item.classList.toggle('is-hidden', !match);
        item.classList.remove('is-open');
        item.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
        if (match) visibleCount++;
      });

      faqEmpty.hidden = visibleCount > 0;
      document.getElementById('faq').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------- Search form ---------- */
  const searchForm = document.getElementById('support-search-form');
  const searchInput = document.getElementById('support-search-input');
  const searchMsg = document.getElementById('support-search-msg');

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = searchInput.value.trim();

    if (!value) {
      searchMsg.textContent = 'Type a question or keyword to search.';
      searchInput.focus();
      return;
    }

    const query = value.toLowerCase();
    let visibleCount = 0;

    faqItems.forEach((item) => {
      const text = item.textContent.toLowerCase();
      const match = text.includes(query);
      item.classList.toggle('is-hidden', !match);
      item.classList.remove('is-open');
      item.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
      if (match) visibleCount++;
    });

    faqEmpty.hidden = visibleCount > 0;
    searchMsg.textContent = visibleCount
      ? `Found ${visibleCount} matching question${visibleCount === 1 ? '' : 's'} below.`
      : 'No matches — try a different keyword or contact support below.';
    document.getElementById('faq').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ---------- Live chat button ---------- */
  const chatBtn = document.querySelector('[data-contact="chat"]');
  if (chatBtn) {
    chatBtn.addEventListener('click', () => {
      chatBtn.textContent = 'Connecting…';
      setTimeout(() => {
        chatBtn.textContent = 'Live chat isn\u2019t wired up in this demo';
      }, 800);
    });
  }
})();
