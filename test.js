// Test-only controls. Loaded only with ?test=1.
(() => {
  const panel = document.querySelector('.info');
  const egg = document.querySelector('.egg');
  if (!panel || !egg || panel.querySelector('.auto')) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'auto';
  button.textContent = 'AUTO PLAY: OFF';
  button.setAttribute('aria-pressed', 'false');
  button.style.cssText = 'display:block;width:100%;margin-top:10px;padding:8px 10px;border:1px solid #e8d9b5;border-radius:5px;background:#e8d9b5;color:#202020;font:700 12px system-ui,sans-serif;cursor:pointer;';
  panel.appendChild(button);

  let timer = null;

  const simulateEggClick = () => {
    egg.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  };

  button.addEventListener('click', () => {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
      button.textContent = 'AUTO PLAY: OFF';
      button.setAttribute('aria-pressed', 'false');
      return;
    }

    simulateEggClick();
    timer = setInterval(simulateEggClick, 1200);
    button.textContent = 'AUTO PLAY: ON';
    button.setAttribute('aria-pressed', 'true');
  });
})();
