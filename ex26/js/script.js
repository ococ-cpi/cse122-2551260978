(function () {
  "use strict";

  const form = document.getElementById("frmClb");
  const ketQua = document.getElementById("ketQua");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const hoTen = document.getElementById("hoTen").value.trim();
    const maSv = document.getElementById("maSv").value.trim();
    const lop = document.getElementById("lop").value;
    const knChecked = form.querySelector('input[name="kn"]:checked');
    const kyNang = knChecked ? knChecked.value : "";

    ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
    ketQua.classList.remove("d-none");
  });

  form.addEventListener("reset", function () {
    ketQua.classList.add("d-none");
    ketQua.textContent = "";
  });
})();
