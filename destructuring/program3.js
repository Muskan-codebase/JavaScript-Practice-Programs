// Swap two variables using array destructuring.

let a = 5;
let b = 10;

console.log(`Before Swapping`)
console.log(`A: ${a}`)
console.log(`B: ${b}`);

[a, b] = [b, a]; // swapping variable values

console.log(`After Swapping`)
console.log(`A: ${a}`)
console.log(`B: ${b}`)