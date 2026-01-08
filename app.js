const display = document.getElementById("display")
const equalBtn = document.getElementById("equal")
let operators = ["+","-","*","/"]
let firstValue
let secondValue
let result
let signDisplay
let operatorPos
let operator
let switched = false
let newDisplay = true

// Display numbers on screen
document.querySelectorAll(".operand").forEach((element) => {
    element.addEventListener("click", () => {
        if (newDisplay) {
            display.innerText = ""
            display.innerText = display.innerText + element.innerText
            newDisplay = false
        }
        else if (!newDisplay) {
            display.innerText = display.innerText + element.innerText
        }
    })
})

// Clear display
document.getElementById("clear").addEventListener("click", () => {
    display.innerText = ""
    firstValue = undefined
    secondValue = undefined
    result = undefined
    switched = false
    newDisplay = true
})

// Change the sign of the display
document.getElementById("sign").addEventListener("click", () => {
    if (switched == false) {
        display.innerText = Number(display.innerText) * -1
    }
    else if (switched == true) {
        secondValue = display.innerText.slice(firstValue.length + 1)
        signDisplay = Number(secondValue) * -1
        display.innerText = display.innerText.slice(0, firstValue.length + 1,)
        display.innerText = display.innerText + String(signDisplay)
    }
})

// Deletes the last input 
document.getElementById("delete").addEventListener("click", () => {
    display.innerText = display.innerText.slice(0, -1)
    switched = false
})

// Operate or add operator to display event
document.querySelectorAll(".operator").forEach((element) => {
    element.addEventListener("click", () => {
        operate(element.innerText)
    })
})

// Determine the behavior of the operator buttons
function checkCase() {
    if (typeof(firstValue) == "undefined" || switched == false) {
        return 0
    }
    else if (typeof(firstValue) !== "undefined") {
        return 1
    }
}

// Operate or add operator to display
function operate(operator) {
    switch(checkCase()) {
        case 0:
            firstValue = display.innerText
            display.innerText = display.innerText + operator
            switched = true
            newDisplay = false
            break
        case 1:
            secondValue = display.innerText.slice(firstValue.length + 1)
            result = calculate(operator, firstValue, secondValue)
            display.innerText = result
            display.innerText = display.innerText + operator
            firstValue = String(result)
            break
    }
}

// Calculate the result
function calculate(operator, firstValue, secondValue) {
    switch(operator) {
        case "+":
            return Number(firstValue) + Number(secondValue)
        case "-":
            return Number(firstValue) - Number(secondValue)
        case "*":
            return Number(firstValue) * Number(secondValue)
        case "/":
            return Number(firstValue) / Number(secondValue)
    }
}

// Run the calculate function for the "equal" button
equalBtn.addEventListener("click", () => {
    switch(checkCase()) {
        case 0:
            break
        case 1:
            for (let i = 1; i < display.innerText.length;i++) {
                if (operators.includes(display.innerText[i])) {
                    operatorPos = i
                    break
                }
            }
            firstValue = display.innerText.slice(0, operatorPos)
            secondValue = display.innerText.slice(operatorPos + 1)
            operator = display.innerText.charAt(operatorPos)
            result = calculate(operator, firstValue, secondValue)
            display.innerText = result
            firstValue = display.innerText
            switched = false
            newDisplay = true
            break
    }
})