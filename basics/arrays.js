let arr1 = [];
let arr2 = [1, "aadarsh", true, 2.21, null];

console.log(arr1); // Output: []
console.log(arr2); // Output: [1, "aadarsh", true, 2.21]


console.log(typeof(arr2));




let arr3= new Array(10,20,30);
console.log(arr3);




let arr4= new Array(3); // creates emoty arrat of size 3;
console.log(arr4);




let arr5=new Array(5).fill(10);
console.log(arr5);



let arr6= new Array(11,5,135,153,56);
console.log(arr6.length);

arr6.push(500);
console.log(arr6);//[ 11, 5, 135, 153, 56, 500 ]

arr6.pop();
console.log(arr6);//[ 11, 5, 135, 153, 56 ]

arr6.shift();
console.log(arr6);//[ 5, 135, 153, 56 ]

arr6.unshift(50000);
console.log(arr6);//[ 50000, 5, 135, 153, 56 ]

console.log(arr6.indexOf(50000));// 0

console.log(arr6.includes(5));// true

arr6.push(56,13,1);
console.log(arr6);

let arr7=["shivam", "abhay", "ansh", "harsh"];
let k=arr7.join(" ");
console.log(k);