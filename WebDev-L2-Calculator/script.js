
const display = document.getElementById("display");
const history = document.getElementById("history");

const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const actionButtons = document.querySelectorAll("[data-action]");

let currentInput = "0";
let firstOperand = null;
let currentOperator = null;
let waitingForSecondOperand = false;
let expressionHistory = "";
let errorState = false;

// Update the calculator display
function updateDisplay() {
    display.textContent = currentInput;
    history.textContent = expressionHistory;
}

// Clear the calculator
function clearCalculator() {
    currentInput = "0";
    firstOperand = null;
    currentOperator = null;
    waitingForSecondOperand = false;
    expressionHistory = "";
    errorState = false;
    updateDisplay();
}

// Enter a number or decimal
function inputNumber(value) {
    if (errorState) {
        clearCalculator();
    }

    if (waitingForSecondOperand) {
        currentInput = value === "." ? "0." : value;
        waitingForSecondOperand = false;
        return updateDisplay();
    }

    if (value === "." && currentInput.includes(".")) {
        return;
    }

    if (currentInput === "0" && value !== ".") {
        currentInput = value;
    } else {
        currentInput += value;
    }

    updateDisplay();
}

// Perform arithmetic
function calculate(first, second, operator) {
    switch (operator) {
        case "+":
            return first + second;

        case "-":
            return first - second;

        case "*":
            return first * second;

        case "/":
            if (second === 0) {
                return "ERROR";
            }
            return first / second;

        case "%":
            if (second === 0) {
                return "ERROR";
            }
            return first % second;

        default:
            return second;
    }
}

// Handle operator selection
function chooseOperator(operator) {
    if (errorState) {
        clearCalculator();
        return;
    }

    const inputValue = parseFloat(currentInput);

    if (currentOperator && waitingForSecondOperand) {
        currentOperator = operator;
        expressionHistory = `${firstOperand} ${operator}`;
        updateDisplay();
        return;
    }

    if (firstOperand === null) {
        firstOperand = inputValue;
    } else if (currentOperator) {
        const result = calculate(firstOperand, inputValue, currentOperator);

        if (result === "ERROR") {
            showError("Cannot divide by zero");
            return;
        }

        firstOperand = result;
        currentInput = String(result);
    }

    currentOperator = operator;
    waitingForSecondOperand = true;
    expressionHistory = `${firstOperand} ${operator}`;
    updateDisplay();
}

// Equals button
function performCalculation() {
    if (errorState || currentOperator === null || waitingForSecondOperand) {
        return;
    }

    const secondOperand = parseFloat(currentInput);
    const result = calculate(firstOperand, secondOperand, currentOperator);

    if (result === "ERROR") {
        showError("Cannot divide by zero");
        return;
    }

    expressionHistory = `${firstOperand} ${currentOperator} ${secondOperand} =`;
    currentInput = String(Number(result.toPrecision(12)));
    firstOperand = null;
    currentOperator = null;
    waitingForSecondOperand = true;

    updateDisplay();
}

// Delete the last character
function deleteLastCharacter() {
    if (errorState) {
        clearCalculator();
        return;
    }

    if (waitingForSecondOperand) {
        return;
    }

    if (currentInput.length === 1 ||
        (currentInput.length === 2 && currentInput.startsWith("-"))) {
        currentInput = "0";
    } else {
        currentInput = currentInput.slice(0, -1);
    }

    updateDisplay();
}

// Toggle positive and negative values
function toggleSign() {
    if (errorState) return;

    if (currentInput !== "0") {
        currentInput = currentInput.startsWith("-")
            ? currentInput.slice(1)
            : "-" + currentInput;
    }

    updateDisplay();
}

// Show errors
function showError(message) {
    currentInput = message;
    expressionHistory = "";
    firstOperand = null;
    currentOperator = null;
    waitingForSecondOperand = true;
    errorState = true;
    updateDisplay();
}

// Number button listeners
numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        inputNumber(button.dataset.number);
    });
});

// Operator button listeners
operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

// Action button listeners
actionButtons.forEach(button => {
    button.addEventListener("click", () => {
        switch (button.dataset.action) {
            case "clear":
                clearCalculator();
                break;

            case "delete":
                deleteLastCharacter();
                break;

            case "equals":
                performCalculation();
                break;

            case "sign":
                toggleSign();
                break;
        }
    });
});

// Keyboard support
document.addEventListener("keydown", event => {
    if (/^[0-9]$/.test(event.key)) {
        inputNumber(event.key);
    } else if (event.key === ".") {
        inputNumber(".");
    } else if (["+", "-", "*", "/", "%"].includes(event.key)) {
        chooseOperator(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        performCalculation();
    } else if (event.key === "Backspace") {
        deleteLastCharacter();
    } else if (event.key === "Escape") {
        clearCalculator();
    }
});

// Initial display
updateDisplay();
