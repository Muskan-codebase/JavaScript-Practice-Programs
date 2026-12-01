// Create a class Calculator with a static method to find the square of a number.

class Calculator {

    static square(x) {
        return Math.pow(x, 2);
    }
}

console.log(Calculator.square(2));