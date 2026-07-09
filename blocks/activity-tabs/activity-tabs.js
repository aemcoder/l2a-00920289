export default async function decorate(block) {
  const rows = [...block.children];

  // Group card rows by their tab name (first cell), preserving order.
  const tabOrder = [];
  const groups = new Map();

  rows.forEach((row) => {
    const cells = [...row.children];
    const tabName = (cells[0]?.textContent || '').trim();
    const imageCell = cells[1];
    const textCell = cells[2];
    if (!tabName || !imageCell || !textCell) return;

    if (!groups.has(tabName)) {
      groups.set(tabName, []);
      tabOrder.push(tabName);
    }

    // Build a card from the image + text cells.
    const card = document.createElement('a');
    card.className = 'activity-tabs-card';
    const link = textCell.querySelector('a');
    if (link) card.href = link.getAttribute('href');

    const media = document.createElement('div');
    media.className = 'activity-tabs-card-image';
    const pic = imageCell.querySelector('picture, img');
    if (pic) media.append(pic);

    const body = document.createElement('div');
    body.className = 'activity-tabs-card-body';

    const paras = [...textCell.querySelectorAll('p')];
    const pill = paras[0];
    const heading = textCell.querySelector('h3');
    const desc = paras[1];

    if (pill) {
      const tag = document.createElement('span');
      tag.className = 'activity-tabs-tag';
      tag.textContent = pill.textContent.trim();
      body.append(tag);
    }
    if (heading) {
      const title = document.createElement('h3');
      title.className = 'activity-tabs-card-title';
      title.textContent = (link ? link.textContent : heading.textContent).trim();
      body.append(title);
    }
    if (desc) {
      const d = document.createElement('p');
      d.className = 'activity-tabs-card-desc';
      d.textContent = desc.textContent.trim();
      body.append(d);
    }

    card.append(media, body);
    groups.get(tabName).push(card);
  });

  // Rebuild the block DOM.
  block.textContent = '';

  const menu = document.createElement('div');
  menu.className = 'activity-tabs-menu';
  menu.setAttribute('role', 'tablist');

  const panels = document.createElement('div');
  panels.className = 'activity-tabs-panels';

  tabOrder.forEach((name, i) => {
    const id = `activity-tab-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'activity-tabs-link';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    btn.setAttribute('aria-controls', id);
    btn.textContent = name;
    if (i === 0) btn.classList.add('is-active');

    const panel = document.createElement('div');
    panel.className = 'activity-tabs-panel';
    panel.id = id;
    panel.setAttribute('role', 'tabpanel');
    if (i === 0) panel.classList.add('is-active');

    const grid = document.createElement('div');
    grid.className = 'activity-tabs-grid';
    groups.get(name).forEach((c) => grid.append(c));
    panel.append(grid);

    btn.addEventListener('click', () => {
      menu.querySelectorAll('.activity-tabs-link').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      panels.querySelectorAll('.activity-tabs-panel').forEach((p) => p.classList.remove('is-active'));
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      panel.classList.add('is-active');
    });

    menu.append(btn);
    panels.append(panel);
  });

  block.append(menu, panels);
}
