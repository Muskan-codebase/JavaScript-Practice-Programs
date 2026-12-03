// Create a function createMultiplier() that accepts a number and returns another function that multiplies any given number by it.

function createMultiplier(multiplier) {

    function multiply(number) {
        return number * multiplier;
    }

    return multiply;
}

let n = createMultiplier(2);
console.log(n(5));
console.log(n(8));
