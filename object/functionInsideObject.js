let person = {
  name: "Aadarsh",
  age: 20,
  greet: function() {
    console.log("Hello, my name is " + this.name);
  }
};

person.greet(); // Hello, my name is Aadarsh



