const display = document.querySelector("#display");
const message = document.querySelector("#message");
const buttons = document.querySelector(".buttons");

function append(value) {
  if (display.value === "Error") display.value = "";
  display.value += value;
  message.textContent = "";
}

function clearDisplay() {
  display.value = "";
  message.textContent = "";
}

function backspace() {
  display.value = display.value.slice(0, -1);
  message.textContent = "";
}

// Evaluate a simple two-number expression without eval().
function calculate() {
  const expression = display.value.trim();
  const match = expression.match(/^(-?\d*\.?\d+)\s*([+*/-])\s*(-?\d*\.?\d+)$/);
  if (!match) {
    message.textContent = "Enter a valid two-number expression.";
    return;
  }

  const first = Number(match[1]);
  const operator = match[2];
  const second = Number(match[3]);
  let result;

  if (operator === "+") result = first + second;
  if (operator === "-") result = first - second;
  if (operator === "*") result = first * second;
  if (operator === "/") {
    if (second === 0) {
      display.value = "Error";
      message.textContent = "Cannot divide by zero.";
      return;
    }
    result = first / second;
  }

  display.value = String(Number(result.toFixed(10)));
  message.textContent = "";
}

buttons.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.value !== undefined) append(button.dataset.value);
  if (button.dataset.action === "clear") clearDisplay();
  if (button.dataset.action === "backspace") backspace();
  if (button.dataset.action === "calculate") calculate();
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9.+*/-]$/.test(event.key)) append(event.key);
  else if (event.key === "Enter" || event.key === "=") { event.preventDefault(); calculate(); }
  else if (event.key === "Backspace") backspace();
  else if (event.key === "Escape") clearDisplay();
});
