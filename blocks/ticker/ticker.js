export default async function decorate(block) {
  // Extract the text content from the first cell
  const cell = block.querySelector(':scope > div > div');
  if (!cell) return;

  const text = cell.textContent.trim();
  // Split by the separator (·) to get individual items
  const items = text.split('·').map((item) => item.trim()).filter(Boolean);

  // Build the ticker track with items repeated for seamless loop
  const track = document.createElement('div');
  track.className = 'ticker-track';

  const buildItems = () => {
    items.forEach((item, i) => {
      const span = document.createElement('span');
      span.textContent = item;
      track.appendChild(span);
      if (i < items.length - 1 || true) {
        const sep = document.createElement('span');
        sep.className = 'ticker-sep';
        sep.textContent = '\u00B7';
        track.appendChild(sep);
      }
    });
  };

  // Repeat items twice for seamless scrolling loop
  buildItems();
  buildItems();

  // Replace block content with ticker track
  block.textContent = '';
  block.setAttribute('aria-hidden', 'true');
  block.appendChild(track);
}
