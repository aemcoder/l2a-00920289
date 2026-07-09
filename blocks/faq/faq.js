export default async function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    const cells = [...row.children];
    const questionText = cells[0]?.textContent.trim() || '';
    const answerContent = cells[1];

    row.className = 'faq-item';
    row.textContent = '';

    const button = document.createElement('button');
    button.className = 'faq-question';
    button.type = 'button';
    button.setAttribute('aria-expanded', 'false');

    const label = document.createElement('span');
    label.className = 'faq-label';
    label.textContent = questionText;

    const icon = document.createElement('span');
    icon.className = 'faq-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '+';

    button.append(label, icon);

    const answer = document.createElement('div');
    answer.className = 'faq-answer';
    if (answerContent) {
      answer.append(...answerContent.childNodes);
    }

    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      icon.textContent = expanded ? '+' : '\u2212';
    });

    row.append(button, answer);
  });
}
