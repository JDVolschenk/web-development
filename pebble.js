

function calculator() {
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


    displayResults.style.color = "white";
    displayResults.style.fontFamily = "monospace";
    displayResults.style.fontSize = "40px";
    displayResults.style.fontWeight = "900";

    
    numbers.forEach(number => {
        number.addEventListener('click', () => {
            if (waitingForSecondNumber) {
                displayResults.innerText = "";
                waitingForSecondNumber = false;
            }
            displayResults.innerText += number.innerText;
        });
    });

    
    [addButton, subtractButton, multiplyButton].forEach(button => {
        button.addEventListener('click', () => {
            if (displayResults.innerText === "") return;
            
            if (operator && !waitingForSecondNumber) {
                // If there's already an operator and numbers, calculate intermediate result
                calculateResult();
            }
            
            operator = button.innerText;
            firstNumber = displayResults.innerText;
            waitingForSecondNumber = true;
        });
    });

   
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

    
    clearButton.addEventListener('click', () => {
        displayResults.innerText = "";
        firstNumber = "";
        secondNumber = "";
        operator = "";
        waitingForSecondNumber = false;
    });
}

calculator();