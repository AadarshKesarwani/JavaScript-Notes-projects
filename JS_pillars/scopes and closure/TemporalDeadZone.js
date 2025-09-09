// 🔹 Temporal Dead Zone (TDZ) in JavaScript

// TDZ ek concept hai jo let aur const variables ke sath hota hai.


// 🔹 Why TDZ is Important?

// Avoids accidental access before declaration.

// Makes code predictable (no more undefined due to hoisting).

// Ensures clean scoping with let and const.









console.log(a); // undefined (hoisting hoti hai)
var a = 10;


console.log(b); // ❌ ReferenceError: Cannot access 'b' before initialization
let b = 20;


console.log(c); // ❌ ReferenceError
const c = 30;



function test() {
  console.log(x);  // ❌ ReferenceError (TDZ active)
  let x = 5;
}
test();



{
  // TDZ start (before 'y' is declared)
  console.log(y);  // ❌ ReferenceError
  let y = 100;     // Declaration (TDZ end)
  console.log(y);  // ✅ 100
}
