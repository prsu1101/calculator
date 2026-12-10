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
    if (b === 0) return "You wasted water by trying to divide by 0 someone somewhere died of thirst, Thank you!!!"
    return a / b;
}

function roundResult(number) {
    if (typeof number !== "number") return number;
    return Math.round(number * 10000)/ 10000;
}

let firstNumber = "";
let secondNumber = "";
let operator = "";
let currentInput = "";
let shouldResetScreen = false;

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
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.querySelector("#equals");
const clearButton = document.querySelector("#clear");
const decimalButton = document.querySelector("#decimal");
const backspaceButton = document.querySelector("#backspace")

digitButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (shouldResetScreen) {
            currentInput = "";
            shouldResetScreen = false;
    }
        const clickedDigit = button.textContent;
        currentInput += clickedDigit;
        display.textContent = currentInput;
    });
});

operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (currentInput === "") return;
        const clickedOperator = button.textContent;

        //check if full pair exists and chain calculation can be done 
        if (firstNumber !== "" && operator !== "" && currentInput !== ""){
            const result = roundResult(operateNumbers(Number(firstNumber), operator, Number(currentInput)));
            display.textContent = result;

            if (typeof result === "string") {
                currentInput = "";
                firstNumber = "";      
                operator = "";
                shouldResetScreen = true;
                return;
            } 

            firstNumber = String(result)
        }else {
            firstNumber = currentInput
        }
        operator = clickedOperator;
        currentInput = "";
        decimalButton.disabled = false;
    })
})

clearButton.addEventListener("click", () =>{
    firstNumber = "";
    secondNumber = "";
    operator = "";
    currentInput = "";
    display.textContent = "0";
    shouldResetScreen = false;
    decimalButton.disabled = false;
})

equalsButton.addEventListener("click", () => {
    if (firstNumber === "" || operator === "" || currentInput === "")return;

    secondNumber = currentInput;
    const result = roundResult(operateNumbers(Number(firstNumber), operator, Number(secondNumber)));

    display.textContent = result;

    if (typeof result === "string") {
        currentInput = "";
        firstNumber = ""; 
        operator = "";
        shouldResetScreen = true;
        return;
    } 
    currentInput = String (result);
    firstNumber = "";
    operator = "";
    shouldResetScreen = true;
    decimalButton.disabled = false;
});


decimalButton.addEventListener("click", () => {
    if (shouldResetScreen) {
        currentInput = "";
        shouldResetScreen = false;
    }

    if (currentInput.includes(".")) return;

    if (currentInput === "") {
        currentInput = "0.";
    } else {
        currentInput += ".";
    }

    display.textContent = currentInput;
    decimalButton.disabled = true;
})

backspaceButton.addEventListener("click", () => {
    if (shouldResetScreen || currentInput === "") return;

    currentInput = currentInput.slice(0,-1);

    if (!currentInput.includes(".")) {
        decimalButton.disabled = false;
    }

    display.textContent = currentInput === "" ? "0": currentInput;
});