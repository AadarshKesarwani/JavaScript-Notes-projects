function introduce(city, country) {
    console.log(`Hi, I am ${this.name} from ${city}, ${country}`);
}

const user = { name: "Aadarsh" };

introduce.call(user, "Ghaziabad", "India");
// Hi, I am Aadarsh from Ghaziabad, India
