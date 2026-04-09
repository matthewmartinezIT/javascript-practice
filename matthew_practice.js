// =========================
// Task 1: Variables & Booleans
// =========================
let name = "Matthew";
let age = 32;
let isStudent = true;

console.log("Name:", name);
console.log("Age:", age);
console.log("Student:", isStudent);


// =========================
// Task 2: If / Else (Voting)
// =========================
let votingAge = 32;

if (votingAge >= 18) {
    console.log("You are eligible to vote");
} else {
    console.log("You are not eligible to vote");
}


// =========================
// Task 3: Boolean Condition
// =========================
let isLoggedIn = true;

if (isLoggedIn) {
    console.log("Welcome back!");
} else {
    console.log("Please log in");
}


// =========================
// Task 4: Loop (1 to 10)
// =========================
for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// =========================
// Task 5: Even & Odd
// =========================
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i + " - Even number");
    } else {
        console.log(i + " - Odd number");
    }
}


// =========================
// Task 6: Array Iteration
// =========================
let fruits = ["Apple", "Banana", "Orange", "Mango"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}


// =========================
// Task 7: Mini Challenge
// =========================
let numbers = [5, 12, 8, 15, 3];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 10) {
        console.log(numbers[i] + " - Large number");
    } else {
        console.log(numbers[i] + " - Small number");
    }
}