
// Get HTML Elements
const currentDisplay = document.getElementById("currentDisplay");
const previousDisplay = document.getElementById("previousDisplay");
const themeToggle = document.getElementById("themeToggle");
const historyList = document.getElementById("historyList");

// Calculator Variables
let current = "0";
let previous = "";
let operator = null;
let resetScreen = false;

// Update Calculator Display
function updateDisplay() {
    currentDisplay.textContent = current;
    previousDisplay.textContent = previous;
}

// Number Input
function appendNumber(number) {

    if (current === "Error") clearDisplay();

    if (resetScreen) {
        current = "0";
        resetScreen = false;
    }

    if (number === "." && current.includes(".")) return;

    if (number === "." && current === "0") {
        current = "0.";
    }
    else if (current === "0" && number !== ".") {
        current = number;
    }
    else if (current.replace("-", "").length < 15) {
        current += number;
    }

    updateDisplay();
}

// Select Operator
function chooseOperator(op) {

    if (current === "Error") return;

    if (operator !== null && !resetScreen) {
        calculate();
    }

    previous = current;
    operator = op;
    resetScreen = true;

    previousDisplay.textContent =
        previous + " " + getSymbol(operator);
}

// Operator Symbols
function getSymbol(op) {
    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷"
    };

    return symbols[op];
}

// Calculate Result
function calculate() {

    if (operator === null || previous === "") return;

    const firstNumber = parseFloat(previous);
    const secondNumber = parseFloat(current);

    let result;

    switch (operator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                current = "Error";
                previous = "";
                operator = null;
                updateDisplay();
                return;
            }

            result = firstNumber / secondNumber;
            break;
    }

    const expression =
        `${previous} ${getSymbol(operator)} ${current}`;

    if (!Number.isFinite(result)) {
        current = "Error";
    } else {
        result = Number(result.toPrecision(12));
        current = String(result);

        addHistory(`${expression} = ${current}`);
    }

    previous = "";
    operator = null;
    resetScreen = true;

    updateDisplay();
}

// Clear All
function clearDisplay() {
    current = "0";
    previous = "";
    operator = null;
    resetScreen = false;

    updateDisplay();
}

// Delete Last Digit
function deleteNumber() {

    if (current === "Error" || resetScreen) {
        current = "0";
        resetScreen = false;
    }
    else {
        current = current.slice(0, -1);

        if (current === "" || current === "-") {
            current = "0";
        }
    }

    updateDisplay();
}

// Percentage
function percentage() {

    if (current === "Error") return;

    current = String(
        Number(parseFloat(current) / 100)
    );

    updateDisplay();
}

// Positive / Negative
function toggleSign() {

    if (current === "Error") return;

    if (parseFloat(current) !== 0) {
        current = String(-parseFloat(current));
    }

    updateDisplay();
}

// Dark / Light Mode
themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    const isLight =
        document.body.classList.contains("light-mode");

    themeToggle.textContent = isLight ? "🌙" : "☀️";
});

// Add Calculation History
function addHistory(calculation) {

    const emptyMessage =
        historyList.querySelector(".empty-history");

    if (emptyMessage) {
        emptyMessage.remove();
    }

    const item = document.createElement("li");
    item.textContent = calculation;

    historyList.prepend(item);

    // Keep only last 5 calculations
    while (historyList.children.length > 5) {
        historyList.lastElementChild.remove();
    }
}

// Clear History
document.getElementById("clearHistory")
    .addEventListener("click", function() {

        historyList.innerHTML =
            '<li class="empty-history">No calculations yet</li>';
    });

// Button Click Events
document.querySelectorAll("[data-number]").forEach(button => {

    button.addEventListener("click", function() {
        appendNumber(button.dataset.number);
    });

});

document.querySelectorAll("[data-operator]").forEach(button => {

    button.addEventListener("click", function() {
        chooseOperator(button.dataset.operator);
    });

});

document.querySelectorAll("[data-action]").forEach(button => {

    button.addEventListener("click", function() {

        const action = button.dataset.action;

        switch(action) {

            case "clear":
                clearDisplay();
                break;

            case "delete":
                deleteNumber();
                break;

            case "percent":
                percentage();
                break;

            case "sign":
                toggleSign();
                break;

            case "calculate":
                calculate();
                break;
        }

    });

});

// Keyboard Support
document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (key >= "0" && key <= "9") {
        appendNumber(key);
    }

    else if (key === ".") {
        appendNumber(".");
    }

    else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        deleteNumber();
    }

    else if (key === "Escape") {
        clearDisplay();
    }

    else if (key === "%") {
        percentage();
    }

});

// Initial Display
updateDisplay();
