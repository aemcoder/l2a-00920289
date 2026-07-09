export default async function decorate(block) {
  const rows = [...block.children];

  // Row 0: heading
  const headingRow = rows[0];
  const heading = headingRow.querySelector('h2');

  // Row 1: tab labels
  const tabLabelRow = rows[1];
  const tabLabels = [...tabLabelRow.children].map((cell) => cell.textContent.trim());

  // Remaining rows: cards (3 cards per tab)
  const cardRows = rows.slice(2);
  const cardsPerTab = Math.ceil(cardRows.length / tabLabels.length);

  // Build section heading
  const sectionHeading = document.createElement('div');
  sectionHeading.className = 'activity-tabs-heading';
  if (heading) sectionHeading.appendChild(heading);

  // Build tab menu
  const tabMenu = document.createElement('div');
  tabMenu.className = 'activity-tabs-menu';
  tabMenu.setAttribute('role', 'tablist');

  tabLabels.forEach((label, i) => {
    const btn = document.createElement('button');
    btn.className = `activity-tabs-tab${i === 0 ? ' is-active' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    btn.textContent = label;
    btn.addEventListener('click', () => {
      tabMenu.querySelectorAll('.activity-tabs-tab').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      block.querySelectorAll('.activity-tabs-pane').forEach((p, pi) => {
        p.classList.toggle('is-active', pi === i);
      });
    });
    tabMenu.appendChild(btn);
  });

  // Build tab panes
  const paneContainer = document.createElement('div');
  paneContainer.className = 'activity-tabs-panes';

  tabLabels.forEach((label, i) => {
    const pane = document.createElement('div');
    pane.className = `activity-tabs-pane${i === 0 ? ' is-active' : ''}`;
    pane.setAttribute('role', 'tabpanel');

    const grid = document.createElement('div');
    grid.className = 'activity-tabs-grid';

    const start = i * cardsPerTab;
    const end = start + cardsPerTab;
    const tabCards = cardRows.slice(start, end);

    tabCards.forEach((row) => {
      const cells = [...row.children];
      const card = document.createElement('a');
      card.className = 'activity-tabs-card';

      // Cell 0: image
      const imgCell = cells[0];
      const pic = imgCell ? imgCell.querySelector('picture') : null;

      // Cell 1: text content (tag, title, desc)
      const textCell = cells[1];

      // Cell 2: link
      const linkCell = cells[2];
      const link = linkCell ? linkCell.querySelector('a') : null;
      if (link) card.href = link.href;

      // Card image
      if (pic) {
        const cardImg = document.createElement('div');
        cardImg.className = 'activity-tabs-card-image';
        cardImg.appendChild(pic);
        card.appendChild(cardImg);
      }

      // Card body
      const cardBody = document.createElement('div');
      cardBody.className = 'activity-tabs-card-body';

      if (textCell) {
        const paragraphs = textCell.querySelectorAll('p');
        const h3 = textCell.querySelector('h3');

        // First paragraph is the tag
        if (paragraphs.length > 0) {
          const tag = document.createElement('span');
          tag.className = 'activity-tabs-tag';
          tag.textContent = paragraphs[0].textContent.trim();
          cardBody.appendChild(tag);
        }

        // h3 is the title
        if (h3) {
          const title = document.createElement('h3');
          title.textContent = h3.textContent.trim();
          cardBody.appendChild(title);
        }

        // Second paragraph is the description
        if (paragraphs.length > 1) {
          const desc = document.createElement('p');
          desc.className = 'activity-tabs-desc';
          desc.textContent = paragraphs[1].textContent.trim();
          cardBody.appendChild(desc);
        }
      }

      card.appendChild(cardBody);
      grid.appendChild(card);
    });

    pane.appendChild(grid);
    paneContainer.appendChild(pane);
  });

  // Clear block and rebuild
  block.textContent = '';
  block.appendChild(sectionHeading);
  block.appendChild(tabMenu);
  block.appendChild(paneContainer);
}
