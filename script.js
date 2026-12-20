document.addEventListener("DOMContentLoaded", function () {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll("[data-subscribe]").forEach(function (button) {
    button.addEventListener("click", function (event) {
      // Fire Subscribe only when Meta Pixel is available.
      if (typeof window.fbq === "function") {
        window.fbq("track", "Subscribe");
      }
      // Give the pixel request a brief chance to start before navigation.
      event.preventDefault();
      const destination = button.href;
      window.setTimeout(function () {
        window.location.href = destination;
      }, 250);
    });
  });
});
