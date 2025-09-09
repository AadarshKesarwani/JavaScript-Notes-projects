(function () {
    console.log("IIFE executed!");
})();




(function () {
    let x = 10;
    console.log("Value of x:", x);
})(); 

// Output: Value of x: 10







(function (a, b) {
    console.log("Sum:", a + b);
})(5, 7);

// Output: Sum: 12








(() => {
    console.log("Arrow IIFE running...");
})();
