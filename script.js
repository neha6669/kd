// Records a button click only. Telegram does not expose whether a visitor
// actually completed joining the channel, so this is not a confirmed Subscribe event.
document.addEventListener('DOMContentLoaded', function () {
  var joinButton = document.getElementById('telegramJoin');
  if (joinButton) {
    joinButton.addEventListener('click', function () {
      if (typeof window.fbq === 'function') {
        window.fbq('trackCustom', 'TelegramJoinClick');
      }
    });
  }
});
