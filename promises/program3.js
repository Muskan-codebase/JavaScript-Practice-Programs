// Create a Promise that checks whether a number is even or odd and resolves or rejects accordingly.

function evenOrOdd(n) {
    return new Promise((resolve, reject) => {
        if (typeof n !== "number" || Number.isNaN(n)) {
            reject(new Error(`Invalid input: "${n}" is not a number`));
            return;
        }

        if (n % 2 === 0) {
            resolve(`The given number ${n} is Even`);
        } else {
            reject(new Error(`The given number ${n} is an Odd number`));
        }
    });
}

// Consuming the Promise using async/await
async function checkNumber(num) {
    try {
        const result = await evenOrOdd(num);
        console.log(result);
    } catch (err) {
        console.error(err.message);
    }
}

checkNumber(2); // Logs: The given number 5 is an Odd number
