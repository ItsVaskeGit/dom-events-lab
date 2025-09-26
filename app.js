/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/

let number1 = 0;
let number2 = 0;
let selectedNum = 1;
let operation=  '';

/*------------------------ Cached Element References ------------------------*/

const numberButtons = document.querySelectorAll('.number');
const operatorButtons = document.querySelectorAll(".operator");
const equals = document.querySelector(".equals");
const display = document.querySelector(".display");

/*----------------------------- Event Listeners -----------------------------*/

numberButtons.forEach((button) => {
    button.addEventListener("click", () => {
        processEntry(button);
    });
})

operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        processOperator(button.innerHTML);
    });
});

equals.addEventListener("click", ()=> {
    processEquals();
});

/*-------------------------------- Functions --------------------------------*/

function processEquals() {
    if(number1 > 0 && number2 > 0) {
        number1 = calculateResult();
        number2 = 0;
        display.innerHTML = number1;
    }
}

const calculateResult = () => {
    switch(operation) {
        case '+':
            return Number(number1) + Number(number2);
        case '-':
            return Number(number1) - Number(number2);
        case '*':
            return Number(number1) * Number(number2);
        case '/':
            return Number(number1) / Number(number2);
    }
}

function processEntry(button) {
    selectedNum === 1 ? number1 += `${button.innerHTML}` : number2 += `${button.innerHTML}`;
    selectedNum === 1 ? display.innerHTML = number1.substring(1) : display.innerHTML = number2.substring(1);
}

function processOperator(button) {
    if(button === '+') {
        operation = '+';
        selectedNum = 2;
    }else if(button === "-") {
        operation = '-';
        selectedNum = 2;
    }else if(button === "*") {
        operation = '*';
        selectedNum = 2;
    }else if(button === "/") {
        operation = "/";
        selectedNum = 2;
    }else if(button === "C") {
        number1 = 0;
        number2 = 0;
        selectedNum = 1;
        display.innerHTML = number1;
    }
}