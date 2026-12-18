(function () {
  "use strict";

  const form = document.getElementById("register-form");
  const fullnameInput = document.getElementById("fullname");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirm-password");
  const formResult = document.getElementById("form-result");

  const tbFullname = document.getElementById("tb-fullname");
  const tbEmail = document.getElementById("tb-email");
  const tbPassword = document.getElementById("tb-password");
  const tbConfirmPassword = document.getElementById("tb-confirm-password");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setStatus(input, messageEl, isValid, message) {
    input.classList.remove("loi", "ok");
    messageEl.classList.remove("loi", "ok");

    if (isValid) {
      input.classList.add("ok");
      messageEl.classList.add("ok");
      messageEl.textContent = "✓ Hợp lệ";
    } else {
      input.classList.add("loi");
      messageEl.classList.add("loi");
      messageEl.textContent = `✗ ${message}`;
    }

    return isValid;
  }

  function validateFullname() {
    const value = fullnameInput.value.trim();
    if (!value) {
      return setStatus(fullnameInput, tbFullname, false, "Họ và tên không được để trống");
    }
    if (value.length < 2) {
      return setStatus(fullnameInput, tbFullname, false, "Họ và tên phải có ít nhất 2 ký tự");
    }
    return setStatus(fullnameInput, tbFullname, true);
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      return setStatus(emailInput, tbEmail, false, "Email không được để trống");
    }
    if (!value.includes("@")) {
      return setStatus(emailInput, tbEmail, false, "Email không hợp lệ (thiếu ký tự @)");
    }
    if (!emailRegex.test(value)) {
      return setStatus(emailInput, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
    }
    return setStatus(emailInput, tbEmail, true);
  }

  function validatePassword() {
    const value = passwordInput.value;
    if (!value) {
      return setStatus(passwordInput, tbPassword, false, "Mật khẩu không được để trống");
    }
    if (value.length < 6) {
      return setStatus(passwordInput, tbPassword, false, "Mật khẩu phải có ít nhất 6 ký tự");
    }
    return setStatus(passwordInput, tbPassword, true);
  }

  function validateConfirmPassword() {
    const value = confirmPasswordInput.value;
    if (!value) {
      return setStatus(confirmPasswordInput, tbConfirmPassword, false, "Vui lòng xác nhận mật khẩu");
    }
    if (value !== passwordInput.value) {
      return setStatus(confirmPasswordInput, tbConfirmPassword, false, "Mật khẩu xác nhận không khớp");
    }
    return setStatus(confirmPasswordInput, tbConfirmPassword, true);
  }

  fullnameInput.addEventListener("input", validateFullname);
  emailInput.addEventListener("input", validateEmail);
  passwordInput.addEventListener("input", function () {
    validatePassword();
    if (confirmPasswordInput.value.length > 0) {
      validateConfirmPassword();
    }
  });
  confirmPasswordInput.addEventListener("input", validateConfirmPassword);

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const isNameOk = validateFullname();
    const isEmailOk = validateEmail();
    const isPasswordOk = validatePassword();
    const isConfirmOk = validateConfirmPassword();

    formResult.classList.remove("ok", "loi");

    if (isNameOk && isEmailOk && isPasswordOk && isConfirmOk) {
      formResult.classList.add("ok");
      formResult.textContent = "✓ Đăng ký tài khoản thành công!";
    } else {
      formResult.classList.add("loi");
      formResult.textContent = "✗ Vui lòng kiểm tra lại các trường bị lỗi ở trên.";
    }
  });
})();
