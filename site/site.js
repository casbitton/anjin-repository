// Only the accent picker needs script. Without it the page is complete.
const picture = document.getElementById('accent');
const group = document.querySelector('.swatches');
group.hidden = false;
group.addEventListener('click', (event) => {
  const chosen = event.target.closest('button');
  if (!chosen) return;
  for (const button of group.querySelectorAll('button')) button.setAttribute('aria-pressed', String(button === chosen));
  picture.src = `site/img/accent-${chosen.dataset.accent}.webp`;
  picture.alt = `A film's page in the dark theme, with a ${chosen.getAttribute('aria-label').toLowerCase()} Play button`;
});
