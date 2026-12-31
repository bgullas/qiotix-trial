// Shows the reading nearest to the pointer on the battery voltage plot.
document.addEventListener('pointermove', e => {
  const svg = e.target.closest?.('[data-plot] svg'); if (!svg) return;
  const box = svg.closest('[data-plot]'), pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()), at = (pt.x - 44) * 10080 / 590;
  const data = box.points ??= box.dataset.plot.split(' ').map(r => r.split(':').map(Number));
  const [m, v] = data.reduce((a, b) => Math.abs(b[0] - at) < Math.abs(a[0] - at) ? b : a), x = 44 + m * 590 / 10080, cur = svg.querySelector('[data-cursor]');
  cur.setAttribute('visibility', 'visible'); cur.firstElementChild.setAttribute('transform', `translate(${x})`); cur.lastElementChild.setAttribute('cx', x); cur.lastElementChild.setAttribute('cy', 196 - (v - 12) * 60);
  const two = n => String(n).padStart(2, '0');
  box.querySelector('[data-read]').textContent = `${4 + Math.floor(m / 1440)} December, ${two(Math.floor(m % 1440 / 60))}:${two(m % 60)}: ${v.toFixed(2)} V`;
});
