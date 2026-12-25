const form = document.querySelector('#login-form');
const message = document.querySelector('#message');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  message.textContent = 'A tela está pronta para integração. O login ainda não está conectado a um servidor.';
});

document.querySelectorAll('[data-section]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    document.querySelector('#section-message').textContent =
      `${link.dataset.section}: esta área será ativada nas próximas etapas.`;
  });
});

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  });
}
