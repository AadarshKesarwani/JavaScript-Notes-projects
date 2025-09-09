//array.reduce(callback, initialValue);


// callback → a function that runs on every element.

// initialValue → optional starting value for accumulation.


//🔹 How it Works Internally

    // The callback function in reduce has 4 parameters:
    // 1. accumulator: The accumulated value previously returned in the last invocation of the callback, or initialValue, if supplied.
    // 2. currentValue: The current element being processed in the array.
    // 3. currentIndex (optional): The index of the current element being processed in the array.
    // 4. array (optional): The array reduce was called upon.

    // The reduce method processes each element of the array from left to right, applying the callback function and updating the accumulator with the returned value.

    // This continues until all elements have been processed, and the final value of the accumulator is returned as the result of the reduce method.

    // Example:
    const numbers = [1, 2, 3, 4, 5];
    const sum = numbers.reduce((acc, curr) => acc + curr, 0);
    console.log(sum); // Output: 15

    