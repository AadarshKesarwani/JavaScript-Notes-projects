function test() {
    x = 10;  // no var/let/const used
}
test();
console.log(x); // ✅ 10 (auto global ban gaya)

// ⚠️ Problem (Why Dangerous?)

// Agar accidentally variable declare karna bhool jao, wo global ban jayega aur dusre code ko overwrite kar sakta hai.

// Debug karna mushkil ho jata hai.

// "Strict Mode" me ye error throw karega












// 👉 Strict mode ke andar auto global allowed nahi hai.


"use strict";

function test2() {
    y = 20; // ❌ Error: y is not defined
}

test2();
