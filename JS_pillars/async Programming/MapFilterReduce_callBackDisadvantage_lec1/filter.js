// filter


// filter() in JavaScript

// 👉 filter() is a higher-order function available for arrays.
// 👉 It creates a new array containing only those elements from the original array that pass a condition (the test function).
// 👉 It does not change the original array.



//working explain

// The filter method works by iterating over each element in the original array and applying the provided test function to each element.
// If the test function returns true for an element, that element is included in the new array.
// If it returns false, the element is excluded.

// In the example below, we use filter to create a new array containing only the even numbers from the original array.


//example 1

const arr = [1, 2, 3, 4, 5];

const even = arr.filter(function (num) {
  return num % 2 === 0;
});

console.log(even); // Output: [2, 4]





//array.filter(callback(element, index, array), thisArg)

// The filter method can take an optional second argument, thisArg, which is used as the this value for the callback function.

const context = { threshold: 2 };
const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter(function (num) {
  return (num % 2 === 0) && (num > this.threshold);
}, context );

console.log(evenNumbers);
// Output: [4]



//