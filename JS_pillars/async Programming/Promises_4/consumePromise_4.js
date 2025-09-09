// promise act as a placeholder object for something that will be available/come in the future

// once the future execution is done, then we might want to execute some additional logic with the result

//to achieve this, we can use the .then() method on the promise

// once the promise is fulfilled, we can use the .then() method to handle the result

// The .then() method takes two arguments: onFulfilled and onRejected

//pr.then(onFulfilled, onRejected);

// onFulfilled is a function that will go to onFulfillment array

// onRejected is a function that will go to onRejection array

//if we just pass only one function, it will be treated as the onFulfilled handler

//priority of microtasks queue is higher than macrotasks queue

// microtasks are executed before macrotasks




//return type of .then() is a promise



console.log("start");

setTimeout(() => {
  console.log("timer 1 done");
}, 3000);

const pr = new Promise((resolve, reject) => {
    console.log("executor callback triggered by promise constructor");
  const randomNumber = Math.floor(Math.random() * 100);
  console.log("random number generated:", randomNumber);
  setTimeout(() => {
    if (randomNumber % 2 == 0) {
      resolve(randomNumber);
    } else {
      reject(randomNumber);
    }
  }, 4000);
});

pr.then(
  function f() {
    console.log("execting f");
  },
  function g() {
    console.log("execting g");
  }
);
pr.then(
  function h() {
    console.log("execting h");
  },
  function i() {
    console.log("execting i");
  }
);


for(let i=0;i<1000000000;i++){}
for(let i=0;i<1000000000;i++){}

console.log("end");



//output

// start
// executor callback triggered by promise constructor
// random number generated: 25
// end
// timer 1 done
// execting g
// execting i