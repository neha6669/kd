document.addEventListener('DOMContentLoaded', function () {
  const button = document.getElementById('telegramJoin');

  if (button) {
    button.addEventListener('click', function () {
      if (typeof fbq === 'function') {
        fbq('track', 'Subscribe');
      }
    });
  }
});
