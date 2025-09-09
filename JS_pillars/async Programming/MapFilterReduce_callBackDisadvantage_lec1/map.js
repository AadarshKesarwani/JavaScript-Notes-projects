const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(function (num) {
  return num * 2;
});

console.log(doubled);

// Output: [2, 4, 6, 8, 10]

// The map method creates a new array populated with the results of calling a provided function on every element in the calling array.

// It does not modify the original array.

//working

// The map method works by iterating over each element in the original array and applying the provided function to each element.
// It collects the results of these function calls into a new array, which is then returned as the result of the map method.


//array.map(callback(currentValue, index, array), thisArg);

// The map method can take an optional second argument, thisArg, which is used as the this value for the callback function.

// If thisArg is not provided, undefined is used as the this value.

//example 2
const arr = [1, 2, 3, 4, 5];
const thisValue = { multiplier: 2 };

const doubledd = arr.map(function (num) {
  return num * this.multiplier;
}, thisValue);

console.log(doubledd);
// Output: [2, 4, 6, 8, 10]