setTimeout(() => {
  console.log("This is executed after 2 seconds");
}, 2000);

console.log("This is executed immediately");

// Explanation: The setTimeout function is used to delay the execution of a function by a specified amount of time (in this case, 2000 milliseconds or 2 seconds). However, the code outside of the setTimeout function continues to execute immediately, demonstrating the asynchronous nature of JavaScript.

// In this example, the message "This is executed immediately" will be logged to the console right away, while the message "This is executed after 2 seconds" will be logged after a 2-second delay.

 