//🔹 Example 1: Variable mai assign karna

let sum = function(a, b) {
  return a + b;
};

console.log(sum(5, 3)); // 8




//🔹 Example 2: Callback ke liye

setTimeout(function() {
  console.log("Hello after 2 seconds!");
}, 2000);




//.🔹 Example 3: Array methods mai

let numbers = [1, 2, 3, 4];

let squares = numbers.map(function(num) {
  return num * num;
});

console.log(squares); // [1, 4, 9, 16]









//🔹 Difference b/w Named Function aur Anonymous Function
// Named function
function greet() {
  console.log("Hello");
}

// Anonymous function
let greet2 = function() {
  console.log("Hello");
};






// 🔹 Relation with Arrow Function

// Arrow functions (()=>{}) bhi basically anonymous hote hain,
// bas unka syntax chhota aur modern hai.

// Example:



let multiply = (a, b) => a * b;
console.log(multiply(4, 5)); // 20
