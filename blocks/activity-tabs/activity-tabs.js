export default async function decorate(block) {
  const rows = [...block.children];

  // Identify tab-header rows (single cell with only text, no image)
  const tabs = [];
  let currentTab = null;

  rows.forEach((row) => {
    const cells = [...row.children];
    const isTabHeader = cells.length === 1 && !cells[0].querySelector('picture');
    if (isTabHeader) {
      currentTab = {
        label: cells[0].textContent.trim(),
        cards: [],
      };
      tabs.push(currentTab);
      row.remove();
    } else if (currentTab) {
      currentTab.cards.push(row);
      row.remove();
    }
  });

  // Build tab menu
  const tabMenu = document.createElement('div');
  tabMenu.className = 'activity-tabs-menu';

  tabs.forEach((tab, i) => {
    const btn = document.createElement('button');
    btn.textContent = tab.label;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    if (i === 0) btn.classList.add('is-active');
    btn.addEventListener('click', () => switchTab(i));
    tabMenu.appendChild(btn);
  });

  // Build tab panes
  const panesContainer = document.createElement('div');
  panesContainer.className = 'activity-tabs-panes';

  tabs.forEach((tab, i) => {
    const pane = document.createElement('div');
    pane.className = 'activity-tabs-pane';
    pane.setAttribute('role', 'tabpanel');
    if (i === 0) pane.classList.add('is-active');

    const grid = document.createElement('div');
    grid.className = 'activity-tabs-grid';

    tab.cards.forEach((cardRow) => {
      const card = document.createElement('div');
      card.className = 'activity-tabs-card';

      const cells = [...cardRow.children];
      const imgCell = cells[0];
      const textCell = cells[1];

      if (imgCell) {
        const imgWrap = document.createElement('div');
        imgWrap.className = 'activity-tabs-card-image';
        imgWrap.innerHTML = imgCell.innerHTML;
        card.appendChild(imgWrap);
      }

      if (textCell) {
        const body = document.createElement('div');
        body.className = 'activity-tabs-card-body';
        const paragraphs = [...textCell.querySelectorAll('p')];
        const h3 = textCell.querySelector('h3');

        if (paragraphs.length > 0) {
          const tag = document.createElement('span');
          tag.className = 'activity-tabs-tag';
          tag.textContent = paragraphs[0].textContent;
          body.appendChild(tag);
        }

        if (h3) {
          const title = document.createElement('h3');
          title.textContent = h3.textContent;
          body.appendChild(title);
        }

        if (paragraphs.length > 1) {
          const desc = document.createElement('p');
          desc.className = 'activity-tabs-desc';
          desc.textContent = paragraphs[1].textContent;
          body.appendChild(desc);
        }

        card.appendChild(body);
      }

      grid.appendChild(card);
    });

    pane.appendChild(grid);
    panesContainer.appendChild(pane);
  });

  block.textContent = '';
  block.appendChild(tabMenu);
  block.appendChild(panesContainer);

  function switchTab(index) {
    tabMenu.querySelectorAll('button').forEach((btn, i) => {
      btn.classList.toggle('is-active', i === index);
      btn.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });
    panesContainer.querySelectorAll('.activity-tabs-pane').forEach((pane, i) => {
      pane.classList.toggle('is-active', i === index);
    });
  }
}
