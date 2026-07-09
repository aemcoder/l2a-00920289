export default async function decorate(block) {
  const rows = [...block.children];
  // Skip the first row (heading), make remaining rows into accordion items
  rows.forEach((row, index) => {
    if (index === 0) return; // heading row
    const questionCell = row.children[0];
    const answerCell = row.children[1];

    // Set up aria attributes for accessibility
    questionCell.setAttribute('role', 'button');
    questionCell.setAttribute('aria-expanded', 'false');
    if (answerCell) {
      answerCell.setAttribute('role', 'region');
    }

    // Toggle open/close on click
    questionCell.addEventListener('click', () => {
      const isOpen = row.classList.contains('open');
      // Close all other items
      rows.forEach((r, i) => {
        if (i > 0) {
          r.classList.remove('open');
          const qCell = r.children[0];
          if (qCell) qCell.setAttribute('aria-expanded', 'false');
        }
      });
      // Toggle the clicked item
      if (!isOpen) {
        row.classList.add('open');
        questionCell.setAttribute('aria-expanded', 'true');
      }
    });
  });
}
