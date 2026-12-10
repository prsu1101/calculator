function addNumbers(a, b) {
    return a + b;
}

function subtractNumbers(a, b) {
    return a - b;
}

function multiplyNumbers(a, b) {
    return a * b;
}

function divideNumbers(a, b) {
    return a / b;
}

let firstNumber = "";
let secondNumber = "";
let operator = "";
let currentInput = "";

function operateNumbers(num1, op, num2) {
    if (operator === "+") {
        return addNumbers(num1, num2);
    } else if (operator === "-") {
        return subtractNumbers(num1, num2);
    }else if (operator === "*") {
        return multiplyNumbers(num1, num2);
    }else if (operator === "/") {
        return divideNumbers(num1, num2);
    }
}

const digitButtons = document.querySelectorAll(".digit");
const display = document.querySelector("#display");

digitButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const clickedDigit = button.textContent;
        currentInput += clickedDigit;
        display.textContent = currentInput;
    });
});

const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.querySelector("#equals");
const clearButton = document.querySelector("#clear");

operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const clickedOperator = button.textContent;
        firstNumber = currentInput;
        display.textContent = button.textContent;
        currentInput = "";
    })
})

clearButton.addEventListener("click", () =>{
    const clickedClear = clearButton.textContent;
    console.log(clickedClear)
})

equalsButton.addEventListener("click", () => {
    const clickedEquals = equalsButton.textContent;
    secondNumber = currentInput;
    console.log(secondNumber)
})

