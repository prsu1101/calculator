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

function operateNumbers(firstNumber, operator, secondNumber) {
    if (operator === "+") {
        return addNumbers(firstNumber, secondNumber);
    } else if (operator === "-") {
        return subtractNumbers(firstNumber, secondNumber);
    }else if (operator === "*") {
        return multiplyNumbers(firstNumber, secondNumber);
    }else if (operator === "/") {
        return divideNumbers(firstNumber, secondNumber);
    }
}

console.log(operateNumbers(2, "+", 3));
console.log(operateNumbers(7, "-", 1));
console.log(operateNumbers(4, "*", 6));
console.log(operateNumbers(9, "/", 3));