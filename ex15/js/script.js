(function () {
  "use strict";

  const expressionDisplay = document.getElementById("expression-display");
  const resultDisplay = document.getElementById("result-display");
  const keypad = document.querySelector(".keypad");

  let currentExpression = "";
  let isCalculated = false;

  function updateDisplay() {
    expressionDisplay.textContent = currentExpression || "0";
  }

  function clearAll() {
    currentExpression = "";
    isCalculated = false;
    expressionDisplay.textContent = "0";
    resultDisplay.textContent = "0";
  }

  function appendValue(val) {
    if (isCalculated) {
      if (/[0-9.(]/.test(val)) {
        currentExpression = "";
      }
      isCalculated = false;
    }

    currentExpression += val;
    updateDisplay();
  }

  function evaluateExpression(expr) {
    const normalized = expr
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");

    if (!/^[0-9+\-*/().\s]+$/.test(normalized)) {
      throw new Error("Biểu thức không hợp lệ");
    }

    const fn = new Function("return (" + normalized + ")");
    const value = fn();

    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new Error("Lỗi phép tính");
    }

    return Math.round(value * 1e10) / 1e10;
  }

  function calculateResult() {
    if (!currentExpression.trim()) {
      return;
    }

    try {
      const result = evaluateExpression(currentExpression);
      resultDisplay.textContent = String(result);
      isCalculated = true;
    } catch (err) {
      resultDisplay.textContent = "Lỗi";
      isCalculated = true;
    }
  }

  keypad.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) {
      return;
    }

    const action = button.dataset.action;
    const value = button.dataset.value;

    if (action === "clear") {
      clearAll();
      return;
    }

    if (action === "calculate") {
      calculateResult();
      return;
    }

    if (value !== undefined) {
      appendValue(value);
    }
  });
})();
