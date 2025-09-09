// 🔹 Function Expression Kya Hai?

// Jab hum ek function ko ek variable mai store karte hain, use Function Expression bolte hain.

// Matlab function ka naam dena optional hota hai (agar naam nhi doge to wo anonymous function hoga).





// First-Class Citizen:

// JavaScript mai functions ko variables mai store kar sakte ho.

// Dusre functions ko argument ke roop mai pass kar sakte ho.

// Functions ko return bhi kar sakte ho.




// Named Function Expression
const addd = function sum(a, b) {
    return a + b;
};

// Anonymous Function Expression
const multiply = function(a, b) {
    return a * b;
};










// 🔹 Important Points:

// Hoisting nhi hoti:

// Function Declaration (normal function jo function keyword se banate hain) hoisting hota hai.

// Lekin Function Expression hoisting nhi hota. Matlab function ko use karne se pehle define karna padega.




console.log(add(2, 3)); // ❌ Error: Cannot access 'add' before initialization

const add = function(a, b) {
    return a + b;
};






const greet = function(name) {
    return "Hello, " + name;
};

console.log(greet("Aadarsh")); // Hello, Aadarsh
