Pebble Calculator:
-A minimalist calculator created with HTML,CSS and Javascript, with a pebble-themed design.

FEATURES:
-Basic Arithmetic operations: addition,subtraction and multiplication.
-Clear button to reset calculations.
-Responsive design with calm background.
-Large easy to read display.
-Simple button grid layout.

This is a detailed explanation on how the javascript code implements the calculator functionality:

Variable declaration and DOM selection: 
    
    const numbers = document.querySelectorAll(".buttonOne,.buttonTwo,.buttonThree,.buttonFour,.buttonFive,.buttonSix,.buttonSeven,.buttonEight,.buttonNine,.buttonZero");
    const displayResults = document.querySelector("#pebbleDisplay");
    const addButton = document.querySelector(".add");
    const subtractButton = document.querySelector(".subtract");
    const multiplyButton = document.querySelector(".multiply");
    const equalsButton = document.querySelector(".sum");
    const clearButton = document.querySelector("#clearButton");

    let firstNumber = "";
    let secondNumber = "";
    let operator = "";
    let waitingForSecondNumber = false;

-Selects all calculator buttons from the HTML.
-Initializes variables to store: 
      -firstNumber: The first input number.
      -secondNumber: The second input number.
      -operator: The selected operation.
      -waitingForSecondNumber: A flag to track whether the user is expected to input the second number.




Display styling: 

displayResults.style.color = "white";
    displayResults.style.fontFamily = "monospace";
    displayResults.style.fontSize = "40px";
    displayResults.style.fontWeight = "900";

-Applies visual styles to the calculator display(#pebbleDisplay).

Number button logic:

numbers.forEach(number => {
        number.addEventListener('click', () => {
            if (waitingForSecondNumber) {
                displayResults.innerText = "";
                waitingForSecondNumber = false;
            }
            displayResults.innerText += number.innerText;
        });
    });

-Listens for clicks on number buttons.
-If waitingForSecondNumber is true (meaning an operator was clicked), it clears the display before accepting the second number.
-Appends the clicked number to the display ("1" then "2" shows "12").



Operator logic: 

[addButton, subtractButton, multiplyButton].forEach(button => {
        button.addEventListener('click', () => {
            if (displayResults.innerText === "") return;
            
            if (operator && !waitingForSecondNumber) {
                
                calculateResult();
            }
            
            operator = button.innerText;
            firstNumber = displayResults.innerText;
            waitingForSecondNumber = true;
        });
    });

-Listens for clicks on +,-, or *.
-If the display is empty, it ignores the click.
-If an operator was already selected (5+), it calculates the result (5+3=8), before accepting a new operator.
-Saves the current display value as firstNumber and sets waitingForSecondNumber to true.


Calculator logic:

equalsButton.addEventListener('click', () => {
        if (!operator || waitingForSecondNumber) return;
        calculateResult();
    });

    function calculateResult() {
        secondNumber = displayResults.innerText;
        
        if (firstNumber === "" || secondNumber === "") return;
        
        const num1 = parseFloat(firstNumber);
        const num2 = parseFloat(secondNumber);
        let result;
        
        switch (operator) {
            case "+": result = num1 + num2; break;
            case "-": result = num1 - num2; break;
            case "*": result = num1 * num2; break;
            default: result = "Error";
        }
        
        displayResults.innerText = result;
        firstNumber = result.toString();
        operator = "";
        waitingForSecondNumber = false;
    }

-When "=" is clicked:
-Checks if an operator is selected and the second number is ready.
-Calls calculateResult().

-The calculateResult() function:
-Converts firstNumber and secondNumber to floats.
-Performs the operation and displays the result.
-Resets the operator and waitingForSecondNumber for the next calculation.

Clear logic:

clearButton.addEventListener('click', () => {
        displayResults.innerText = "";
        firstNumber = "";
        secondNumber = "";
        operator = "";
        waitingForSecondNumber = false;
    });

-Resets the display and all stored values (firstNumber,secondNumber,operator) when CLEAR is clicked.



FLOW EXAMPLE:

1. User clicks 5: displayResults shows "5".
2. User clicks +: firstNumber = "5", operator = "+" , waitingForSecondNumber = true.
3. User clicks 3: Display clears, shows "3" (now secondNumber = "3").
4. User clicks =: calculateResult() runs (5+3=8), result "8" is displayed.
