let person = {
  name: "Aadarsh",
  age: 20,
  greet: function() {
    console.log("Hello, my name is " + this.name);
  }
};

person.greet(); // Hello, my name is Aadarsh



for (let key in person) {
  console.log(key, person[key]);
}



console.log(Object.keys(person)); // ["name", "age", "greet"]


console.log(Object.values(person)); // ["Aadarsh", 20, ƒ]



console.log(Object.entries(person));
// [["name","Aadarsh"], ["age",20], ["greet",ƒ]]


