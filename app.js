let display = document.getElementById("display")
let addBtn = document.getElementById("add")
let equalBtn = document.getElementById("equal")
let firstValue
let secondValue
let result
let formattedDisplay
let calculate = false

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
    calculate = false
})

// Display operators and make them calculate the result
document.querySelectorAll(".operator").forEach((element) => {
    element.addEventListener("click", () => {
        if (!calculate) {
            display.innerText = display.innerText + element.innerText
            calculate = true
        }
        else if (calculate) {
            calc()
            display.innerText = display.innerText + element.innerText
        }
    })
})

// Calculate the result 
equalBtn.addEventListener("click", calc)

function calc() {
    if (display.innerText.includes("+")) {
        addition()
    }
    else if (display.innerText.includes("-")) {
        subtraction()
    }
    else if (display.innerText.includes("*")) {
        multiplication()
    }
    else if (display.innerText.includes("/")) {
        division()
    }
}

function addition() {
    formattedDisplay = display.innerText.split("+")
    firstValue = formattedDisplay[0]
    secondValue = formattedDisplay[1]
    result = Number(firstValue) + Number(secondValue)
    display.innerText = result
}

function subtraction() {
    formattedDisplay = display.innerText.split("-")
    firstValue = formattedDisplay[0]
    secondValue = formattedDisplay[1]
    result = Number(firstValue) - Number(secondValue)
    display.innerText = result
}

function multiplication() {
    formattedDisplay = display.innerText.split("*")
    firstValue = formattedDisplay[0]
    secondValue = formattedDisplay[1]
    result = Number(firstValue) * Number(secondValue)
    display.innerText = result
}

function division() {
    formattedDisplay = display.innerText.split("/")
    firstValue = formattedDisplay[0]
    secondValue = formattedDisplay[1]
    result = Number(firstValue) / Number(secondValue)
    display.innerText = result
}

// Change the sign of the display
document.getElementById("sign").addEventListener("click", () => {
    display.innerText = Number(display.innerText) * -1
})

// Deletes the last input 
document.getElementById("delete").addEventListener("click", () => {
    display.innerText = display.innerText.slice(0, -1)
})
