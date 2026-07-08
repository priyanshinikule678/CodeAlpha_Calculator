const display = document.getElementById('display');

// This function adds the clicked number or symbol to the screen
function appendValue(input) {
    display.value += input;
}

// This function clears the screen when you press 'C'
function clearDisplay() {
    display.value = "";
}

// This function calculates the total when you press '='
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}