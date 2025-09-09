// 🔹 Hoisting in JavaScript

// Definition:
// Hoisting ek JavaScript ka mechanism hai jisme variable aur function declarations ko execution se pehle (compile phase me) memory me "lift" kar diya jata hai.
// Matlab code run hone se pehle hi JS engine variables/functions ke names ko memory me reserve kar leta hai.




// 🔑 Summary

// var → Hoist hota hai (value = undefined)

// let/const → Hoist hote hain, but TDZ me rehte hain (error agar pehle access karein).

// Function Declaration → Fully hoist hoti hai (with body).

// Function Expression / Arrow Function → Sirf variable hoist hota hai (value undefined)




var a;        // declaration hoist hogaya
console.log(a); // undefined
a = 10;       // initialization yaha hoti hai




//🔹 Example 2: let / const Hoisting


console.log(x); 
let x = 5;//❌ ReferenceError: Cannot access 'x' before initialization


//Kyuki let aur const hoist to hote hain (unka naam memory me store hota hai), lekin wo Temporal Dead Zone (TDZ) me rehte hain jab tak unhe initialize nahi kar dete.









//🔹 Example 3: Function Hoisting

greet(); // Hello

function greet() {
  console.log("Hello");//👉 Output: Hello
}




//🔹 Example 4: Function Expression Hoisting

sayHi(); // ❌ TypeError: sayHi is not a function

var sayHi = function() {
  console.log("Hi");
};

//👉 Output: Error
// Kyuki yaha var hoist hota hai (sirf undefined ke saath), lekin function expression ki value baad me assign hoti hai.
// To execution time pe sayHi = undefined hota hai.




