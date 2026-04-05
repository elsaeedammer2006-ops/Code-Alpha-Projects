const display = document.getElementById("display");

const appendDisplay = (input) => {
  let lastChar = display.value.slice(-1);
  let ops = ["/", "*", "-", "+", "%", "."];

  if (ops.includes(input) && ops.includes(lastChar)) {
    return;
  }
  display.value += input;
};

const clearDisplay = () => {
  display.value = "";
};

const deleteDisplay = () => {
  display.value = display.value.slice(0, -1);
};

const calculate = () => {
  let expression = display.value;
  let result;

  let operator;
  if (expression.includes("+")) {
    operator = "+";
  } else if (expression.includes("-")) {
    operator = "-";
  } else if (expression.includes("*")) {
    operator = "*";
  } else if (expression.includes("/")) {
    operator = "/";
  } else if (expression.includes("%")) {
    operator = "%";
  }

  let parts = expression.split(operator);
  let num1 = parseFloat(parts[0]); // الرقم الأول
  let num2 = parseFloat(parts[1]); // الرقم الثاني

  if (operator === "+") {
    result = num1 + num2;
  } else if (operator === "-") {
    result = num1 - num2;
  } else if (operator === "*") {
    result = num1 * num2;
  } else if (operator === "/") {
    if (num2 === 0) {
      result = "Error";
    } else {
      result = num1 / num2;
    }
  } else if (operator === "%") {
    result = num1 % num2;
  }

  display.value = result;
};
