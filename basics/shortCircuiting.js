// What is Short Circuiting?

// Jab hum logical operators (&&, ||) ka use karte hain,
// to JavaScript poori condition check nahi karti,
// agar pehle hi answer mil jaye to baaki check nahi karti — isko hi kehte hain short circuiting.



//  1. OR (||) Operator – Returns First Truthy Value

console.log("Aadarsh" || "Kesarwani");  // ➤ "Aadarsh"
console.log(0 || "Hello");             // ➤ "Hello"
console.log("" || false || 25);        // ➤ 25



// ➤ Agar left side truthy hai → wahi return karega (right ko dekhega hi nahi)
// ➤ Agar left falsey hai → right ko check karega






// 2. AND (&&) Operator – Returns First Falsy Value

console.log("Aadarsh" && "Kesarwani");  // ➤ "Kesarwani"
console.log(null && "Hello");          // ➤ null
console.log(true && 0 && "Yes");       // ➤ 0



// ➤ Agar left falsey hai → wahi return karega (short-circuit)
// ➤ Agar left truthy hai → right ko check karega