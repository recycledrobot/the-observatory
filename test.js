// Test-only controls. Loaded only with ?test=1.
(() => {
  const panel = document.querySelector('.info');
  const egg = document.querySelector('.egg');
  if (!panel || !egg) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'auto';
  button.textContent = 'AUTO PLAY: OFF';
  button.setAttribute('aria-pressed', 'false');
  panel.appendChild(button);

  let timer = null;

  button.addEventListener('click', () => {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
      button.textContent = 'AUTO PLAY: OFF';
      button.setAttribute('aria-pressed', 'false');
      return;
    }

    egg.click();
    timer = setInterval(() => egg.click(), 1200);
    button.textContent = 'AUTO PLAY: ON';
    button.setAttribute('aria-pressed', 'true');
  });
})();
