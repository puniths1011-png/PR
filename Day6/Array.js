// Array 1

let numbers = [10, 20, 30, 40, 50];
console.log(numbers);
console.log("Length of the array: " + numbers.length);
console.log("First element: " + numbers[0]);
console.log("Last element: " + numbers[numbers.length - 1]);

// Array 2

let cities = ["mysore", "Banglore", "Delhi", "Mumbai", "Chanai"];

console.log("Total number of cities: " + cities.length);
cities.push("pune");
console.log("Total number of cities: " + cities);
cities.shift();
console.log("Total number of cities: " + cities);
let cityindex = cities.indexOf("Mumbai");
console.log("Index of mumbai is: " + cityindex);
