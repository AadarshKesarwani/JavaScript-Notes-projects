//promise

// A promise is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.

// Promises are a way to handle asynchronous operations in JavaScript, providing a cleaner alternative to callback functions.

// A promise can be in one of three states:
//  pending,
//  fulfilled,
//  or rejected.

// A promise is created using the Promise constructor, which takes a function (executor) as an argument. The executor function is executed immediately and is passed two functions: resolve and reject.

 

//explaining all lines

// The Promise constructor is called with a function that takes two parameters: resolve and reject.
// This function is executed immediately when the Promise is created.







const myPromise = new Promise((resolve, reject) => {
    // Asynchronous operation here
    const success = true; // Simulate success or failure
    if (success) {
        // If the operation is successful, call resolve with the result.
        resolve("Operation successful");
    } else {
        // If the operation fails, call reject with the error.
        reject("Operation failed");
    }
});
console.