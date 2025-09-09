function greet(city, country) {
    console.log(`Hello, my name is ${this.name}. I live in ${city}, ${country}`);
}

const person = { name: "Aadarsh" };

greet.apply(person, ["Ghaziabad", "India"]);

//Hello, my name is Aadarsh. I live in Ghaziabad, India