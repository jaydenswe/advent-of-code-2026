const fs = require("node:fs")
// Read puzzle input as a UTF-8 string
const input = fs.readFileSync("day-01-input.txt", "utf8")
// Parse input string into an array of integers
const turnIntoArray = input.trim('\n').split('\n').map((x) => x * 1)

// Declare array of input numbers
const numbers = turnIntoArray

// Declare empty object to store key-value pairs
const frequencies = {}

// Initialise function to retrieve the times each number occurs in the array and sort values
function getCommonNumbers(sortDirection){
    // Loop through the numbers array
    for (let i = 0; i < numbers.length; i++) {
        // Retrieve the number at the current array index
        const number = numbers[i]
        // Check whether the number has previously been encountered
        if (frequencies[number] === undefined) {
            // Store number and start the count of the times it appears
            frequencies[number] = 1
        }
        // Condition if number already appears
        else {
            // Increment the frequency of the number
            frequencies[number] = frequencies[number] + 1
        }
    }
    // Convert frequency object into an array of key-value pairs
    const objCopy = Object.entries(frequencies)
    let frequenciesSorted;
    // Added condition to differentiate between which sorting algorithm we want to use
    if (sortDirection === "highest") {
    // Iterate through the first three sorted entries
        frequenciesSorted = objCopy.sort((a, b) => b[1] - a[1])
    }
    else {
        frequenciesSorted = objCopy.sort((a, b) => a[1] - b[1])
    }
    calculateProduct(frequenciesSorted)

}

// Calculate and display the product of the selected numbers
function calculateProduct(frequenciesSorted) {
    // Declare a variable to keep a running total of the final value
    let product = 1;
    // Loop to obtain the 3 values that appear the most
    for (let i = 0; i < 3; i++) {
        let number = frequenciesSorted[i][0]
        // Multiply each value together and assign to running product total
        product *= number
    }
    console.log(product)
}

getCommonNumbers("highest")