export default async function decorate(block) {
  // Structure: single row with two cells - image cell and content cell
  const row = block.children[0];
  if (!row) return;

  const cells = [...row.children];
  const imageCell = cells[0];
  const contentCell = cells[1];

  // Remove wrapping <p> from image if present (EDS decorateMain adds <p> around bare images)
  if (imageCell) {
    const img = imageCell.querySelector('img');
    if (img) {
      const picture = img.closest('picture');
      if (picture) {
        imageCell.innerHTML = '';
        imageCell.appendChild(picture);
      }
    }
  }
}
