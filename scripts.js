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
    if (op === "+") {
        return addNumbers(num1, num2);
    } else if (op === "-") {
        return subtractNumbers(num1, num2);
    }else if (op === "*") {
        return multiplyNumbers(num1, num2);
    }else if (op === "/") {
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
        if (currentInput === "") return;
        const clickedOperator = button.textContent;

        //check if full pair exists and chain calculation can be done 
        if (firstNumber !== "" && operator !== "" && currentInput !== ""){
            const result = operateNumbers(Number(firstNumber), operator, Number(currentInput));
            display.textContent = result;
            firstNumber = String(result)
        }else {
            firstNumber = currentInput
        }
        operator = clickedOperator;
        currentInput = "";
    })
})

clearButton.addEventListener("click", () =>{
    firstNumber = "";
    secondNumber = "";
    operator = "";
    currentInput = "";
    display.textContent = "0";
})

equalsButton.addEventListener("click", () => {
    if (firstNumber === "" || operator === "" || currentInput === "")return;

    secondNumber = currentInput;
    const result = operateNumbers(Number(firstNumber), operator, Number(secondNumber));

    display.textContent = result;
    currentInput = String (result);
    firstNumber = "";
    operator = "";
});

