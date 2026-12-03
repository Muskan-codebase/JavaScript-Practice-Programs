// Write a program using try...catch to handle division by zero.

function Division(x, y) {

    try {

        if (x === 0 || y === 0) {

            throw new Error("Number should not be divisible by Zero")
        } else if (x < 0 || y < 0) {
            throw new Error("Please enter a positive number!")
        }

        let result = x / y;
        console.log(`Result = ${result.toFixed(2)}`);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

Division(248, 2);