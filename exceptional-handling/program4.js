// Write a program using try...catch...finally to demonstrate the execution of all three blocks.

function Addition(x, y) {

    try {

        if (x < 0 || y < 0) {

            throw new Error("Values must be positive")

        } else if (x === 0 || y === 0) {

            throw new Error("Addition by zero is not allowed!");

        } else if (typeof x !== "number" || typeof y !== "number") {

            throw new Error("Numbers must be of numeric type");
        }

        let z = x + y;
        console.log(`The addition of ${x} and ${y} is ${z}`);

    } catch (error) {

        console.log("Error:", error.message);

    } finally {

        console.log("Thank you for your time!");
    }
}

Addition(33, 22);