const display = document.getElementById("display")
const addBtn = document.getElementById("add")
const equalBtn = document.getElementById("equal")
let firstValue
let secondValue
let result
let signDisplay
let switched = false

// Display numbers on screen
document.querySelectorAll(".operand").forEach((element) => {
    element.addEventListener("click", () => {
        display.innerText = display.innerText + element.innerText
    })
})

// Clear display
document.getElementById("clear").addEventListener("click", () => {
    display.innerText = ""
    firstValue = undefined
    secondValue = undefined
    result = undefined
    switched = false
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
})

// Operate or add operator to display
document.querySelectorAll(".operator").forEach((element) => {
    element.addEventListener("click", () => {
        operate(element)
    })
})

function checkCase() {
    if (typeof(firstValue) == "undefined" || switched == false) {
        return 0
    }
    else if (typeof(firstValue) !== "undefined") {
        return 1
    }
}

function operate(operator) {
    switch(checkCase()) {
        case 0:
            firstValue = display.innerText
            display.innerText = display.innerText + operator.innerText
            switched = true
            break
        case 1:
            secondValue = display.innerText.slice(firstValue.length + 1)
            result = calculate(operator, firstValue, secondValue)
            display.innerText = result
            display.innerText = display.innerText + operator.innerText
            firstValue = String(result)
            break
    }
}

function calculate(operator, firstValue, secondValue) {
    switch(operator.innerText) {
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
