export default async function decorate(block) {
  // Collect the authored words (one per row).
  const words = [...block.children]
    .map((row) => row.textContent.trim())
    .filter(Boolean);

  block.textContent = '';

  const track = document.createElement('div');
  track.className = 'ticker-track';
  track.setAttribute('aria-hidden', 'true');

  // Build one full sequence of word + separator.
  const buildSequence = (parent) => {
    words.forEach((word, i) => {
      const item = document.createElement('span');
      item.className = 'ticker-item';
      item.textContent = word;
      parent.appendChild(item);

      const sep = document.createElement('span');
      sep.className = 'ticker-sep';
      sep.textContent = '·';
      parent.appendChild(sep);
      // trailing sep on last word keeps the wrap seamless; keep it for all.
      if (i === words.length - 1) sep.dataset.last = 'true';
    });
  };

  // Duplicate the sequence twice so the -50% animation loops seamlessly.
  buildSequence(track);
  buildSequence(track);

  block.appendChild(track);
}
