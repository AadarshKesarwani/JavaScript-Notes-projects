function greet(name) {
  return `Hello, ${name}!`;
}

function processUserInput(callback) {
  let name = "Aadarsh";
  return callback(name);
}

console.log(processUserInput(greet));
// Output: Hello, Aadarsh!


// In this example, `greet` is a callback function passed to `processUserInput`.




function multiplier(factor) {
  return function (number) {
    return number * factor;
  };
}

const double = multiplier(2);
console.log(double(5)); // 10

const triple = multiplier(3);
console.log(triple(5)); // 15
