// Promise
// onFulfilled, onRejected


//these are the two possible outcomes of a promise

// onFulfilled - when the promise is resolved
// onRejected - when the promise is rejected

// Promise.prototype.then() is used to handle both outcomes

// The then() method takes two arguments: onFulfilled and onRejected

// These are the two possible outcomes of a promise

//they are arrays of functions

// The functions in these arrays are called when the promise is fulfilled or rejected

//these functions remain in memory until the promise is pending

// Once the promise is settled (either fulfilled or rejected), the functions are called which will execute the appropriate callbacks

//these functions are called in the order they were added

//they are executed in the order they were added

//microtasks is the queue in which these callback are stored in order

// They are executed after the currently executing script and before any macrotasks



