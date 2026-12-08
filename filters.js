const filters = document.querySelector('.filters');
const buttons = Array.from(filters.querySelectorAll('button'));
const papers = Array.from(document.querySelectorAll('.paper'));
const status = document.querySelector('#result-count');

for (const button of buttons) {
  const category = button.dataset.filter;
  const total = category === 'All' ? papers.length : papers.filter(p => p.dataset.group === category).length;
  const badge = button.querySelector('span');
  if (badge) badge.textContent = String(total);

  button.addEventListener('click', () => {
    for (const option of buttons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    for (const paper of papers) {
      paper.hidden = category !== 'All' && category !== paper.dataset.group;
    }
    const count = papers.filter(paper => !paper.hidden).length;
    status.textContent = `Showing ${count} publications.`;
  });
}
filters.hidden = false;
