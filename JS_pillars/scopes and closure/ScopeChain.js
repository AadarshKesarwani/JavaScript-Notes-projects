let globalVar = "I am Global";

function outer() {
  let outerVar = "I am Outer";

  function inner() {
    let innerVar = "I am Inner";
    console.log(innerVar);   // ✅ "I am Inner" (current scope)
    console.log(outerVar);   // ✅ "I am Outer" (parent scope)
    console.log(globalVar);  // ✅ "I am Global" (global scope)
  }

  inner();
}

outer();
