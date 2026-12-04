document.getElementById('year').textContent = new Date().getFullYear();

const tiles = document.querySelectorAll('.tile');

function setTile(tile, open) {
  const btn = tile.querySelector('.tile-btn');
  const panel = tile.querySelector('.panel');
  tile.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
  panel.hidden = !open;
}

tiles.forEach(tile => {
  tile.querySelector('.tile-btn').addEventListener('click', () => {
    const isOpen = tile.classList.contains('open');
    tiles.forEach(t => setTile(t, false));   // keep one section open at a time
    if (!isOpen) {
      setTile(tile, true);
      tile.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
});

// Nav "Contact" link opens the contact tile
document.querySelectorAll('[data-open]').forEach(link => {
  link.addEventListener('click', () => {
    const tile = document.getElementById(link.dataset.open + '-tile');
    if (tile) { tiles.forEach(t => setTile(t, false)); setTile(tile, true); }
  });
});