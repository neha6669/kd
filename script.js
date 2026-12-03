// This records a Telegram button click, not a confirmed Telegram channel subscription.
    document.getElementById('telegramJoin').addEventListener('click', function () {
      if (typeof fbq === 'function') {
        fbq('trackCustom', 'TelegramJoinClick');
      }
    });
