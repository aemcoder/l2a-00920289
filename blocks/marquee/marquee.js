export default async function decorate(block) {
  const row = block.querySelector(':scope > div');
  const cell = row ? row.querySelector(':scope > div') : null;
  const text = cell ? cell.textContent.trim() : '';

  // Parse the words from the content (separated by · or similar delimiters)
  const words = text.split(/\s*[·•|]\s*/).map((w) => w.trim()).filter(Boolean);

  // Build ticker track with doubled content for seamless loop
  const track = document.createElement('div');
  track.className = 'marquee-track';

  const buildItems = () => words.flatMap((word, i) => {
    const span = document.createElement('span');
    span.textContent = word;
    const items = [span];
    if (i < words.length - 1 || true) {
      const sep = document.createElement('span');
      sep.className = 'marquee-sep';
      sep.textContent = '·';
      items.push(sep);
    }
    return items;
  });

  // Double the items for seamless infinite scroll
  buildItems().forEach((el) => track.appendChild(el));
  buildItems().forEach((el) => track.appendChild(el));

  // Replace block content
  block.textContent = '';
  block.appendChild(track);
}
