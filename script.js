// Function to append numbers and operators to the result screen
function appendToResult(value) {
    const result = document.getElementById('result');
    result.value += value;
}

// Function to clear the result screen
function clearResult() {
    const result = document.getElementById('result');
    result.value = '';
}

// Function to calculate the expression
function calculate() {
    const result = document.getElementById('result');
    try {
        result.value = eval(result.value); // Uses JavaScript's eval function to evaluate the expression
    } catch (error) {
        result.value = 'Error';
    }
}
