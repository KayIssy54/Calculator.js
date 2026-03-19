
let history = [];


function addToHistory(operand1, operand2, operator, result) {
    history.push({
        operand1: operand1,
        operand2: operand2,
        operator: operator,
        result: result
    });
}


function add(a, b) {
    let result = a + b;
    addToHistory(a, b, "+", result);
    return result;
}


function subtract(a, b) {
    let result = a - b;
    addToHistory(a, b, "-", result);
    return result;
}


function multiply(a, b) {
    let result = a * b;
    addToHistory(a, b, "*", result);
    return result;
}


function divide(a, b) {
    if (b === 0) {
        console.log("Error: Cannot divide by zero");
        return null;
    }
    let result = a / b;
    addToHistory(a, b, "/", result);
    return result;
}


function viewHistory() {
    if (history.length === 0) {
        console.log("No calculations yet.");
        return;
    }

    console.log("Calculation History:");
    history.forEach((item, index) => {
        console.log(
            `${index + 1}. ${item.operand1} ${item.operator} ${item.operand2} = ${item.result}`
        );
    });
}