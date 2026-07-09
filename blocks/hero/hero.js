export default async function decorate(block) {
  const row = block.firstElementChild;
  if (!row) return;
  const cells = [...row.children];
  const [imageCell, contentCell] = cells;

  if (imageCell) imageCell.classList.add('hero-bg');
  if (contentCell) contentCell.classList.add('hero-content');

  // Tag the badge (first paragraph that is only an <em> with no link)
  if (contentCell) {
    const badge = [...contentCell.querySelectorAll('p')].find(
      (p) => p.querySelector('em') && !p.querySelector('a') && p.children.length === 1,
    );
    if (badge) {
      badge.classList.add('hero-badge');
      const em = badge.querySelector('em');
      if (em) {
        badge.textContent = em.textContent;
      }
    }
  }
}
