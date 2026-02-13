//Opretors
//Arthimetic Opretors
let a = 23;
let b = 10;
let sum = a + b;
let sub = a - b;
let Mul = a * b;
let Div = a / b;

console.log("The sum of a and b is: " + sum);
console.log("The sub of a and b is: " + sub);
console.log("The Mul of a and b is: " + Mul);
console.log("The Div of a and b is: " + Div);

//Assignment Opretors
let c = 5;
c += 10;
console.log(c);
c -= 5;
console.log(c);

//Comarison Opretors
let y = 5;
let result = y > 8;
console.log(result);

//Logical Opretors

let isWeekend = false;
let isHoliday = true;

if (isWeekend || isHoliday) {
  console.log("You can take rest");
} else {
  console.log("Go to work");
}

// Increment and Decrement
let x = 10;
x++;
console.log(x);
x--;
console.log(x);
