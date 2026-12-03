// Write a function that throws an error if the provided age is less than 18.

function checkAge(age) {

    try {

        if (age < 18) {

            throw new Error("Age must be 18 or above!")
        }

        console.log(`You are ${age} years old. You are now eligible to Vote`);

    } catch (error) {

        console.log("Error:", error.message);

    }
}

checkAge(16);