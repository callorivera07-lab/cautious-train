const visualizer = document.querySelector('.visualizer');

if (visualizer) {
  Array.from({ length: 24 }).forEach((_, index) => {
    const bar = document.createElement('span');
    bar.style.setProperty('--height', `${24 + (index % 7) * 10}px`);
    visualizer.appendChild(bar);
  });
}
