function outer() {
  let m = 100;
  function inner() {
    console.log(m); // 100 (lexical scope: inner can access outer variables)
  }
  inner();
}
outer();
