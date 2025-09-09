function greet(name){
    return "Hello " +name;
}

function higherOrder(fn){
    return fn("Aadarsh");
}

console.log(higherOrder(greet));  //Hello Aadarsh




function outer() {
  return function inner() {
    return "I am inner function";
  };
}

let result = outer();  // outer() ek function return karega
console.log(result()); // Output: I am inner function


//map

let nums = [1, 2, 3, 4];

let doubled = nums.map(function(n) {
  return n * 2;
});
console.log(doubled); // [2, 4, 6, 8]




//filtre

let even = nums.filter(function(n) {
  return n % 2 === 0;
});
console.log(even); // [2, 4]





let sum = nums.reduce(function(acc, n) {
  return acc + n;
}, 0);

console.log(sum); // 10