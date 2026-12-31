// Before/after slider drag interaction for the braces results demo
(function () {
  const range = document.getElementById('ba-range');
  const after = document.getElementById('ba-after');
  const handle = document.getElementById('ba-handle');
  if (!range || !after || !handle) return;

  function update(value) {
    after.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
    handle.style.left = value + '%';
  }

  range.addEventListener('input', (e) => update(e.target.value));
  update(range.value);
})();
