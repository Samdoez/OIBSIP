const previousOperandText = document.getElementById('previous-operand');
const currentOperandText = document.getElementById('current-operand');
const numberButtons = document.querySelectorAll('.number-btn');
const operatorButtons = document.querySelectorAll('.operator-btn');
const equalsButton = document.getElementById('equals-btn');
const clearButton = document.getElementById('clear-btn');
const deleteButton = document.getElementById('delete-btn');

let currentOperand = '0';
let previousOperand = '';
let operation = undefined;
let resetNextInput = false;

function updateDisplay() {
    currentOperandText.innerText = currentOperand;
    if (operation != null) {
        previousOperandText.innerText = `${previousOperand} ${operation}`;
    } else {
        previousOperandText.innerText = '';
    }
}

function clear() {
    currentOperand = '0';
    previousOperand = '';
    operation = undefined;
    resetNextInput = false;
    updateDisplay();
}

// Delete the last number
function deleteLast() {
    if (currentOperand === 'Cannot divide by 0') {
        clear();
        return;
    }
    if (resetNextInput) return;

    if (currentOperand.length === 1) {
        currentOperand = '0';
    } else {
        currentOperand = currentOperand.slice(0, -1);
    }
    updateDisplay();
}

// Append Number or Decimal
function appendNumber(number) {
    if (currentOperand === 'Cannot divide by 0') {
        currentOperand = '0';
    }

    if (resetNextInput) {
        currentOperand = '';
        resetNextInput = false;
    }

    // Prevent multiple decimals
    if (number === '.' && currentOperand.includes('.')) return;

    // Handle leading zero
    if (currentOperand === '0' && number !== '.') {
        currentOperand = number;
    } else if (currentOperand === '' && number === '.') {
        currentOperand = '0.';
    } else {
        currentOperand += number;
    }

    updateDisplay();
}

// Choose Operator (Supports Chaining)
function chooseOperator(selectedOperation) {
    if (currentOperand === 'Cannot divide by 0') return;

    // If an operation is already queued, compute it first (operator chaining)
    if (previousOperand !== '' && !resetNextInput) {
        compute();
        if (currentOperand === 'Cannot divide by 0') return;
    }

    operation = selectedOperation;
    previousOperand = currentOperand;
    resetNextInput = true;
    updateDisplay();
}

function compute() {
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);

    if (isNaN(prev) || isNaN(current)) return;

    let result;
    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '−':
            result = prev - current;
            break;
        case '×':
            result = prev * current;
            break;
        case '÷':
            if (current === 0) {
                currentOperand = 'Cannot divide by 0';
                previousOperand = '';
                operation = undefined;
                resetNextInput = true;
                updateDisplay();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }

    // Fix floating-point precision 
    currentOperand = String(Math.round(result * 100000000) / 100000000);
    operation = undefined;
    previousOperand = '';
    resetNextInput = true;
    updateDisplay();
}

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        appendNumber(button.dataset.number);
    });
});

operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        chooseOperator(button.dataset.operator);
    });
});

equalsButton.addEventListener('click', () => {
    compute();
});

clearButton.addEventListener('click', () => {
    clear();
});

deleteButton.addEventListener('click', () => {
    deleteLast();
});