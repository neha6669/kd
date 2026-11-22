document.addEventListener("DOMContentLoaded", function () {
    var year = document.getElementById("year");
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    document.querySelectorAll("[data-subscribe]").forEach(function (button) {
        button.addEventListener("click", function () {
            if (typeof window.fbq === "function") {
                window.fbq("trackCustom", "TelegramJoinClick");
            }
        });
    });
});
