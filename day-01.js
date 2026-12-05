const fs = require("node:fs")
const input = fs.readFileSync("day-01-input.txt", "utf8")
const turnIntoArray = input.split('\n').map((x) => x * 1)

// Declare array of input numbers
const numbers = turnIntoArray

// Declare empty object to store key-value pairs
const frequencies = {}

// Initialise function to retrieve the times each number occurs in the array and sort values
function getCommonNumbers(){
    // Loop through the numbers array
    for (let i = 0; i < numbers.length; i++) {
        // Assign index to a variable so it can be used for bracket notation
        const number = numbers[i]
        // Check whether number already appears in object
        if (frequencies[number] === undefined) {
            // Store number and start the count of the times it appears
            frequencies[number] = 1
        }
        // Condition if number already appears
        else {
            // Increment the number if it already appears in the object
            frequencies[number] = frequencies[number] + 1
        }
    }
    // Return nested array of frequencies object
    const objCopy = Object.entries(frequencies)
    // Sort in descending order by the value that appears the most
    const frequenciesSorted = objCopy.sort((a, b) => b[1] - a[1])
    calculateProduct(frequenciesSorted)
}

// Declare function to calculate and return the product of the top values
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

getCommonNumbers()