//Funtions

//Example 1
function add(a, b) {
  return a + b;
}
let sum = add(5, 10);
console.log(sum);

//Example 2
function greet(name) {
  console.log("Hello, " + name + "!");
}
greet("Alice");


//Example 3
function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  } else {
    return n * factorial(n - 1);
  }
}
let result = factorial(5);
console.log(result);
