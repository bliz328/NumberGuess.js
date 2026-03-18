const readline = require('readline');

// Create an interface for input and output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askQuestion(question) {
  return new Promise((resolve) => rl.question(question, (answer) => resolve(answer)))
}

function introduceName(name) {
    console.log(`Hello ${name}.`)
}

function introduceAge(age) {
    if (age > 12) {
        console.log(`your so old man get back to sleep!!!`)
    } else {
        console.log(`nice your ${age}.`)
    }
}

// research
// for loop
// while loop

async function main() {
    const name = await askQuestion("What is your name?\n")    
    introduceName(name)

    const age = await askQuestion("how old are you?\n")
    introduceAge(age)
}

// main()
function randomIntFromInterval(min, max) { // min and max included 
  return Math.floor(Math.random() * (max - min + 1) + min);
}

const randomNumber = randomIntFromInterval(1, 10)
console.log(randomNumber)

while (guess != 9) {
    console.log("infinity!!!")
}

process.exit()