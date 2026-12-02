// Extract the first and remaining elements of an array using rest syntax with destructuring.

let numbers = [1, 2, 3, 4, 5];

let [firstNumber, ...remainingNumbers] = numbers;

console.log(firstNumber);
console.log(remainingNumbers);