document.querySelector(".plus").addEventListener("click", function () {
  const num1 = parseFloat(document.querySelector("#num1").value);
  const num2 = parseFloat(document.querySelector("#num2").value);
  let result = document.querySelector(".result");

  result.innerText = String(num1 + num2);
  document.querySelector("#num1").value = "";
  document.querySelector("#num2").value = "";
});

document.querySelector(".minus").addEventListener("click", function () {
  const num1 = parseFloat(document.querySelector("#num1").value);
  const num2 = parseFloat(document.querySelector("#num2").value);
  let result = document.querySelector(".result");

  result.innerText = String(num1 - num2);
  document.querySelector("#num1").value = "";
  document.querySelector("#num2").value = "";
});

document.querySelector(".product").addEventListener("click", function () {
  const num1 = parseFloat(document.querySelector("#num1").value);
  const num2 = parseFloat(document.querySelector("#num2").value);
  let result = document.querySelector(".result");

  result.innerText = String(num1 * num2);
  document.querySelector("#num1").value = "";
  document.querySelector("#num2").value = "";
});

document.querySelector(".division").addEventListener("click", function () {
  const num1 = parseFloat(document.querySelector("#num1").value);
  const num2 = parseFloat(document.querySelector("#num2").value);
  let result = document.querySelector(".result");

  result.innerText = String(num1 / num2);
  document.querySelector("#num1").value = "";
  document.querySelector("#num2").value = "";
});
