let o={k: "v", name: "aadarsh"};
console.log(o);


let obj= new Object();
obj.name="shivam";
obj.id=1;
obj.sec="A";

console.log(obj);

console.log(obj['name']);



function Emp(i,n,s){
    this.name=n;
    this.id=i;
    this.salary=s;
}

const e= new Emp(2,"abhay",10000000);

console.log(e);

e.id=15;

console.log(e);


console.log(e.name);