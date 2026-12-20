(function () {
  "use strict";

  const previewImage = document.getElementById("preview-image");
  const controls = document.getElementById("effect-controls");
  const buttons = controls.querySelectorAll(".effect-btn");

  const effectClasses = Array.from(buttons).map(function (btn) {
    return "effect-" + btn.dataset.effect;
  });

  function applyEffect(effectName, activeButton) {
    previewImage.classList.remove(...effectClasses);
    previewImage.classList.add("effect-" + effectName);

    buttons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    activeButton.classList.add("active");
  }

  controls.addEventListener("click", function (event) {
    const button = event.target.closest(".effect-btn");
    if (!button) {
      return;
    }

    const effectName = button.dataset.effect;
    if (effectName) {
      applyEffect(effectName, button);
    }
  });
})();
