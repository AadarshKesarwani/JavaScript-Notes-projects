function intro(skill1, skill2) {
    console.log(`${this.name} knows ${skill1} and ${skill2}`);
}

const student = { name: "Aadarsh" };

intro.call(student, "JavaScript", "C++");   // call me comma separated
intro.apply(student, ["JavaScript", "C++"]); // apply me array