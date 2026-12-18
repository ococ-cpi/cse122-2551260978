(function () {
  "use strict";

  const displayYear = document.getElementById("display-year");
  const displayMonth = document.getElementById("display-month");
  const displayDay = document.getElementById("display-day");
  const displayWeekday = document.getElementById("display-weekday");
  const greetingMessage = document.getElementById("greeting-message");
  const calendarForm = document.getElementById("calendar-form");
  const inputDay = document.getElementById("input-day");
  const inputMonth = document.getElementById("input-month");
  const inputYear = document.getElementById("input-year");
  const errorMessage = document.getElementById("error-message");

  const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
  });

  function updateGreeting() {
    const currentHour = new Date().getHours();
    let message = "Chào buổi tối!";

    if (currentHour < 12) {
      message = "Chào buổi sáng!";
    } else if (currentHour < 18) {
      message = "Chào buổi chiều!";
    }

    greetingMessage.textContent = message;
  }

  function renderCalendar(day, month, year) {
    const dateObj = new Date(year, month - 1, day);

    // Kiem tra ngay hop le (vi du: 30/02 se bi JS tu dong nhay sang thang 3)
    const isValidDate =
      dateObj.getFullYear() === year &&
      dateObj.getMonth() === month - 1 &&
      dateObj.getDate() === day;

    if (!isValidDate) {
      errorMessage.textContent = "Ngày, tháng hoặc năm không hợp lệ. Vui lòng kiểm tra lại!";
      errorMessage.hidden = false;
      return;
    }

    errorMessage.hidden = true;
    errorMessage.textContent = "";

    displayYear.textContent = year;
    displayMonth.textContent = `Tháng ${month}`;
    displayDay.textContent = day;
    displayWeekday.textContent = weekdayFormatter.format(dateObj);
  }

  calendarForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const day = parseInt(inputDay.value, 10);
    const month = parseInt(inputMonth.value, 10);
    const year = parseInt(inputYear.value, 10);

    if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year)) {
      errorMessage.textContent = "Vui lòng nhập đầy đủ Ngày, Tháng và Năm.";
      errorMessage.hidden = false;
      return;
    }

    renderCalendar(day, month, year);
    updateGreeting();
  });

  // Khoi tao trang lan dau
  renderCalendar(24, 12, 2026);
  updateGreeting();
})();
