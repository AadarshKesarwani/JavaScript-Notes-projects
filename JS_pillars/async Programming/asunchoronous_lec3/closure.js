function createTimer(time,timerId){
    console.log("creating a new timer with timerid",timerId);
    setTimeout(() => {
        console.log("Timer with id", timerId, "executed after", time, "milliseconds");
    }, time);
    console.log("successfully created timer with id", timerId);
}

console.log("starting the code");

createTimer(2000, 1);

createTimer(0, 2);

console.log("starting a loop");
for(let i=0;i<100000000;i++){
    // blocking the event loop
}
console.log("ending the loop");


console.log("last line of code");




// output


// starting the code
// creating a new timer with timerid 1
// successfully created timer with id 1
// creating a new timer with timerid 2
// successfully created timer with id 2
// starting a loop
// ending the loop
// last line of code
// Timer with id 2 executed after 0 milliseconds
// Timer with id 1 executed after 2000 milliseconds







//how or callback able to access the variables of parent function

// closures


// a closure is a function that retains access to its lexical scope, even when the function is executed outside that scope


// closures allow a function to access variables from an enclosing scope or parent function even after the parent function has finished executing


// In JavaScript, closures are created whenever a function is defined inside another function, allowing the inner function to "close over" the variables of the outer function


// This means that the inner function retains access to the variables and parameters of its containing (outer) function, even after the outer function has finished executing.


// closures are created whenever a function is defined inside another function


// this allows the inner function to access the variables and parameters of the outer function


//example
function outerFunction() {
    let outerVariable = "I'm from outer scope";

    function innerFunction() {
        console.log(outerVariable);
    }

    return innerFunction;
}

let inner = outerFunction();
inner(); // "I'm from outer scope"