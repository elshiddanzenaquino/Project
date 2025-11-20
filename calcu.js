const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const addBtn = document.getElementById("addBtn");
const subtractBtn = document.getElementById("subtractBtn");
const multiplyBtn = document.getElementById("multiplyBtn");
const divideBtn = document.getElementById("divideBtn");
const resultDiv = document.getElementById("result");

function getInputValues() {
  const value1 = parseFloat(num1.value);
  const value2 = parseFloat(num2.value);
  return [value1, value2];
}

function displayResult(result) {
  resultDiv.textContent = `Result:  ${result.toFixed(2)}`;
}
function displayError(message) {
  resultDiv.textContent = `Error: ${message}`;
  resultDiv.style.color = "red";
}

addBtn.addEventListener("click", () => {
  const [value1, value2] = getInputValues();
  if (isNaN(value1) || isNaN(value2)) {
    displayError("Please enter valid numbers.");
    return;
  }
  const result = value1 + value2;
  displayResult(result);
  resultDiv.style.color = "black";
});

subtractBtn.addEventListener("click", () => {
  const [value1, value2] = getInputValues();
  if (isNaN(value1) || isNaN(value2)) {
    displayError("Please enter valid numbers.");
    return;
  }
  const result = value1 - value2;
  displayResult(result);
  resultDiv.style.color = "black";
});

multiplyBtn.addEventListener("click", () => {
  const [value1, value2] = getInputValues();
  if (isNaN(value1) || isNaN(value2)) {
    displayError("Please enter valid numbers.");
    return;
  }
  const result = value1 * value2;
  displayResult(result);
  resultDiv.style.color = "black";
});

divideBtn.addEventListener("click", () => {
  const [value1, value2] = getInputValues();
  if (isNaN(value1) || isNaN(value2)) {
    displayError("Please enter valid numbers.");
    return;
  }
  if (value2 === 0) {
    displayError("Cannot divide by zero.");
    return;
  }
  const result = value1 / value2;
  displayResult(result);
  resultDiv.style.color = "black";
});

// Optional: Clear error message when user starts typing
num1.addEventListener("input", () => {
  resultDiv.textContent = "";
});
num2.addEventListener("input", () => {
  resultDiv.textContent = "";
});
