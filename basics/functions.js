function sayHi(){
    console.log("Hello, Aadarsh");
}
sayHi(); // calling fucn





function factorial( x){
    var f=1;
    for(let i=1;i<=x;i++) f*=i;
    return f;
}
console.log(factorial(5));





function add(a,b){
    return a+b;
}
console.log(add(10,20));






function isEvenOrOdd(x){
    if(x % 2 == 0) return "no. is even";
    else "no. is odd";
}
console.log(isEvenOrOdd(10));





function test(){
    let x =10;
    x+=2;
}
console.log(test());//undefined ->bcoz u have not return anything




function fun(...val){
    console.log(val);   
}
fun(10, 20,  30, 40, 50);
//[ 10, 20, 30, 40, 50 ]


const d= new Date();
console.log(d.getTime);
console.log(d.getFullYear);
console.log(d.getMonth);
console.log(d.getDay);
console.log(d.getMilliseconds);
console.log(d.getUTCDate);
console.log(d.getMinutes);
console.log(d.getTimezoneOffset);