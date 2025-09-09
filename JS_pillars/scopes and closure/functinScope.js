function test() {
  let y = 20; // Function scope
  console.log(y); 
}
test();
// console.log(y); ❌ Error: y is not defined
