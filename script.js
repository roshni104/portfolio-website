(() => {
  const filters = [...document.querySelectorAll('.filter')];
  const work = [...document.querySelectorAll('.work-card')];
  const status = document.getElementById('filter-status');
  filters.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach(item => {
      item.classList.toggle('active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    let matches = 0;
    work.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
      if (!card.hidden) matches++;
    });
    status.textContent = 'Showing ' + matches + ' work examples.';
  }));
})();
