// Operators wo symbols hote hain jo values ke upar kuch operations karte hain jaise add, compare, assign, etc.


//arithmatic

let a = 10, b = 3;

console.log(a + b);  // 13
console.log(a - b);  // 7
console.log(a * b);  // 30
console.log(a / b);  // 3.333...
console.log(a % b);  // 1 (remainder)
console.log(a ** b); // 1000 (10^3)






// 2. Assignment Operators (=, +=, -= etc.)

// Use hota hai jab kisi variable ki value update karte ho.

let x = 5;

x += 2; // x = x + 2
x -= 1; // x = x - 1
x *= 3; // x = x * 3







//  3. Comparison Operators (==, ===, <, >)

console.log(5 == "5");   // true (only value check)
console.log(5 === "5");  // false (value + type check)
console.log(10 != 5);    // true
console.log(10 > 5);     // true
console.log(5 >= 5);     // true

//  == ➝ value compare
// === ➝ value + type dono compare (yehi industry me prefer hota hai)





// 4. Logical Operators (&&, ||, !)
//works on boolean val.. 

let p = true;
let q = false;

console.log(p && q);  // false
console.log(p || q);  // true
console.log(!p);      // false







//  5. Unary Operators

let j = 5;

console.log(++j);  // 6 (pre-increment)
console.log(j--);  // 6 (post-decrement, then a = 5)
console.log(typeof j); // number







// 6. Ternary Operator (Short if-else)

let age = 20;
let result = age >= 18 ? "Adult" : "Minor";
console.log(result);  // Adult






//  7.  Bitwise Operators

console.log(5 & 1);  // 1 (binary AND)
console.log(5 | 1);  // 5 (binary OR)
console.log(5 ^ 6);  // 3 (binary XOR)
console.log(5 << 3); // 40 (binary left shift)
console.log(40 >> 3); // 5 (binary right shift)
 






let username = "aadarsh";
let password = "12345";

if (username === "aadarsh" && password === "12345") {
  console.log("Login successful");
} else {
  console.log("Invalid credentials");
}


