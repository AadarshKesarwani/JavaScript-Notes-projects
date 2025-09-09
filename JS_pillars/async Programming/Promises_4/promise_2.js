const pr=new Promise(function exce(resolve,reject){
    console.log("executor callback triggered by promise constructor");
    let randomNumber = Math.floor(Math.random() * 100);
    console.log("Generated random number:", randomNumber);
    if(randomNumber % 2 === 0){
        console.log("even number");
        resolve("Promise resolved");
    }else{
        console.log("odd number");
        reject("Promise rejected");
    }
});

console.log("Promise object created");
console.log(pr);