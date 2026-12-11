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

//buttons for digits 0-9
digitButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (shouldResetScreen) {
            currentInput = "";
            display.style.color = "";
            shouldResetScreen = false;
    }
        const clickedDigit = button.textContent;
        currentInput += clickedDigit;
        display.textContent = currentInput;
    });
});

//buttons for operator buttons +, -, *, /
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

//button add decimal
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

// button backspace clears one digit 
backspaceButton.addEventListener("click", () => {
    if (shouldResetScreen || currentInput === "") return;

    currentInput = currentInput.slice(0,-1);

    if (!currentInput.includes(".")) {
        decimalButton.disabled = false;
    }

    display.textContent = currentInput === "" ? "0": currentInput;
});

//button clear everything
clearButton.addEventListener("click", () =>{
    firstNumber = "";
    secondNumber = "";
    operator = "";
    currentInput = "";
    display.textContent = "0";
    display.style.color = "";
    shouldResetScreen = false;
    decimalButton.disabled = false;
})

// button equals complete operations
equalsButton.addEventListener("click", () => {
    if (firstNumber === "" || operator === "" || currentInput === "")return;

    secondNumber = currentInput;
    const result = roundResult(operateNumbers(Number(firstNumber), operator, Number(secondNumber)));

    display.textContent = result;

    // if divided by 0 and string error string is returned refreshes variable 
    if (typeof result === "string") {
        currentInput = "";
        firstNumber = ""; 
        operator = "";
        shouldResetScreen = true;
        decimalButton.disabled = false;
        display.style.color = "red";
        return;
    } 
    currentInput = String (result);
    firstNumber = "";
    operator = "";
    shouldResetScreen = true;
    decimalButton.disabled = false;
});

//keyboard entry
document.addEventListener("keydown", (event) => {
    const key = event.key;

    // finds digit key stroke, triggers associated digit button click
    if (key>= "0" && key <= "9") {
        const matchingDigit = Array.from(digitButtons).find(
        (btn) => btn.textContent === key
    );
    if (matchingDigit) matchingDigit.click();
    }
    
    // finds associated operator key, triggers associated operator button click
    if (key ==="+" || key === "-" || key === "*" || key ==="/") {
        if (key === "/") event.preventDefault(); // Prevents Firefox quick Find bar
        const matchingOperator = Array.from(operatorButtons).find(
            (btn) => btn.textContent === key
        );
        if (matchingOperator) matchingOperator.click();
    }

    //click decimal
    if (key === ".") {
        decimalButton.click();
    }

    // click equals
    if (key === "=" || key ==="Enter") {
        event.preventDefault();
        equalsButton.click();
    }

    // click backspace
    if ( key === "Backspace") {
        backspaceButton.click();
    }

    //click clear button
    if (key === "Escape") {
        clearButton.click();
    }
}); 