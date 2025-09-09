const arr = [1, 2, 3, 4, 5];

function myMap(array, callback) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    result.push(callback(array[i], i, array));
  }
  return result;
}




const doubled = myMap(arr, function (num){
    return num * 2;
});

console.log(doubled); // Output: [2, 4, 6, 8, 10]


// Explanation: The myMap function takes an array and a callback function as arguments. It iterates over each element of the array, applies the callback function to each element, and stores the result in a new array, which is then returned.