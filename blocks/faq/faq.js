export default async function decorate(block) {
  const rows = [...block.children];

  rows.forEach((row) => {
    const cells = [...row.children];
    const questionCell = cells[0];
    const answerCell = cells[1];

    // Create FAQ item wrapper
    row.classList.add('faq-item');

    // Build question button
    const questionText = questionCell.textContent.trim();
    const button = document.createElement('button');
    button.classList.add('faq-question');
    button.setAttribute('aria-expanded', 'false');

    const span = document.createElement('span');
    span.textContent = questionText;

    const icon = document.createElement('span');
    icon.classList.add('faq-icon');
    icon.textContent = '+';

    button.append(span, icon);

    // Build answer div
    const answerDiv = document.createElement('div');
    answerDiv.classList.add('faq-answer');
    answerDiv.innerHTML = answerCell.innerHTML;

    // Replace row content
    row.replaceChildren(button, answerDiv);

    // Toggle logic
    button.addEventListener('click', () => {
      const isOpen = row.classList.contains('is-open');
      // Close all other items
      block.querySelectorAll('.faq-item.is-open').forEach((item) => {
        item.classList.remove('is-open');
        item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      // Toggle current
      if (!isOpen) {
        row.classList.add('is-open');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });
}
