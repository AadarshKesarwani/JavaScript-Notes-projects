let person = {
  name: "Aadarsh",
  age: 20,
  isStudent: true
};
console.log(person.name); // "Aadarsh"
console.log(person["age"]); // 20
person.city = "Prayagraj"; // new property add
person.age = 21;           // update existing property
console.log(person);
delete person.isStudent;
console.log(person);



