(function () {
  "use strict";

  const hourTens = document.getElementById("hour-tens");
  const hourOnes = document.getElementById("hour-ones");
  const minuteTens = document.getElementById("minute-tens");
  const minuteOnes = document.getElementById("minute-ones");
  const secondTens = document.getElementById("second-tens");
  const secondOnes = document.getElementById("second-ones");
  const colonOne = document.getElementById("colon-one");
  const colonTwo = document.getElementById("colon-two");
  const greetingMessage = document.getElementById("greeting-message");

  function getDigitImagePath(digit) {
    return `images/0${digit}.gif`;
  }

  function updateGreeting(hour) {
    let message = "Chào buổi tối";

    if (hour < 12) {
      message = "Chào buổi sáng";
    } else if (hour < 18) {
      message = "Chào buổi chiều";
    }

    greetingMessage.textContent = message;
  }

  function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Tach chu so hang chuc va hang don vi
    hourTens.src = getDigitImagePath(Math.floor(hours / 10));
    hourOnes.src = getDigitImagePath(hours % 10);

    minuteTens.src = getDigitImagePath(Math.floor(minutes / 10));
    minuteOnes.src = getDigitImagePath(minutes % 10);

    secondTens.src = getDigitImagePath(Math.floor(seconds / 10));
    secondOnes.src = getDigitImagePath(seconds % 10);

    // Nhap nhay 2 dau hai cham moi giay
    const shouldHideColon = seconds % 2 === 1;
    colonOne.classList.toggle("colon-hidden", shouldHideColon);
    colonTwo.classList.toggle("colon-hidden", shouldHideColon);

    updateGreeting(hours);
  }

  // Cap nhat ngay khi mo trang va lap lai moi giay
  updateClock();
  setInterval(updateClock, 1000);
})();
