document.addEventListener('keydown', (e) => {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
  if (e.key.toLowerCase() === 'c') {
    document.getElementById('toggleCompareBtn')?.click();
  } else if (e.key.toLowerCase() === 'r' && e.shiftKey) {
    document.getElementById('resetStudioBtn')?.click();
  }
});
