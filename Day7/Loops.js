// Loops

// For loop
for (let i = 1; i < 10; i++) {
  console.log(i);
}

//Example 2
let fruits = ["Apple", "Banana", "Mango", "Orange"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

//Example 3
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// While loop
let text = "";

let i = 0;
while (i < 10) {
  text += "The number is " + i + "\n";
  i++;
}
console.log(text);

// Do while loop

let k = 1;
do {
  console.log(k);
  k++;
} while (k < 10);
