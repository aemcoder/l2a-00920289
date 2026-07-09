export default async function decorate(block) {
  const row = block.children[0];
  if (!row) return;

  const cells = [...row.children];
  const imageCell = cells[0]; // contains picture/img
  const contentCell = cells[1]; // contains text content

  // Ensure image cell is positioned as background
  if (imageCell) {
    imageCell.setAttribute('aria-hidden', 'true');
  }
}
