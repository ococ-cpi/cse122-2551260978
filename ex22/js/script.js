(function () {
  "use strict";

  const toggleBtn = document.getElementById("theme-toggle");
  const statusText = document.getElementById("theme-status");

  function updateStatus() {
    const isDark = document.body.classList.contains("toi");
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    statusText.textContent = isDark
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";
  }

  toggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("toi");
    updateStatus();
  });

  updateStatus();
})();
