const input = document.getElementById("input");

function append(value) {
  input.value += value;
}

function clearAll() {
  input.value = "";
}

function deleteLast() {
  input.value = input.value.slice(0, -1);
}

function calculate() {
  try {
    let expression = input.value.replace(/÷/g, '/').replace(/×/g, '*');
    let result = eval(expression);
    input.value = result;
  } catch {
    input.value = "Error";
  }
}

// Keyboard support
document.addEventListener("keydown", function (event) {
  const key = event.key;

  if (!isNaN(key) || "+-*/.%".includes(key)) {
    append(key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape") {
    clearAll();
  } else if (key === "=") {
    event.preventDefault();
    calculate();
  }
});