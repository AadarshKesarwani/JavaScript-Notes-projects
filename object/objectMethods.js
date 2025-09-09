// 🔹 Syntax of Object.assign()
// Object.assign(target, ...sources);


// target → jisme properties copy hongi (destination object)

// sources → jisse properties uthani hain (1 ya zyada objects)

// 👉 Matlab ye function source object ke properties ko copy karke target object ke andar daal deta hai.



                    //note

// Soch: Object.assign(target, source1, source2, ...)



let obj1 = {a: 1};
let obj2 = {b: 2};

// yahan {} ek empty object hai jo target hai
let obj3 = Object.assign({}, obj1, obj2);

console.log(obj3); // {a:1, b:2}
