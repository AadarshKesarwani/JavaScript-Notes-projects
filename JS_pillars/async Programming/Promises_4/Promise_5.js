//when p1.them returns a new promise p2, internally p2 is just like any other promise having a value undefined and state pending

//considering p2 is not having exec callback function, then ho it will be resolved/rejected

//p2=p1.then(function g (value){

//g is executed when p1 is resolved

//now function g returns a value, so p2 is resolved with that value

//then after p2 state is fulfilled

//if g throws an error, then p2 is rejected with that error

//hinglish mai bolu to

//jab p1 resolve hoga to g chalega

//g se jo value return hogi wo p2 ko resolve kar degi       

//agar g me error throw hua to p2 reject ho jayega us error ke sath

//agar g me return hi nahi hai to p2 resolve ho jayega with value undefined







//what is exception?

//Exception ka matlab hota hai ki jab koi error ya unexpected situation aati hai program execution ke dauran
//JavaScript me, agar koi error throw hota hai to usse exception kehte hain
//Exceptions ko handle karne ke liye try-catch blocks ka use kiya jata hai


//what is error?

//Error ka matlab hota hai ki jab koi problem hoti hai program execution ke dauran
//JavaScript me, agar koi error throw hota hai to usse error kehte hain
//Errors ko handle karne ke liye try-catch blocks ka use kiya jata hai



//throw keyword

//throw keyword ka use karke hum manually ek error ya exception throw kar sakte hain
//Iska syntax hai: throw expression;
//Jahan expression koi bhi valid JavaScript expression ho sakta hai, jaise ki string, number, ya custom error object




//try-catch block

//try-catch block ka use karke hum exceptions ko handle kar sakte hain

//Iska syntax hai:
//try {
//  // code that may throw an exception
//} catch (error) {
//  // code to handle the exception
//}


//try mai hm risky piece of code rkhte hai jo error throw kr skta hai

//catch mai hm error ko handle krte hai




function manualFunnction(){
    const randomNumber=Math.floor(Math.random()*100);
    if(randomNumber%2===0){
        return randomNumber;
    } else{
        throw new Error('Odd number generated, throwing error');
    }
}


function mainFunction(){
    try{
        const result=manualFunnction();
        console.log('Function executed successfully, result:', result);
    } catch(error){
            console.log('An error occurred:', error.message);
        }       
    }


    mainFunction();