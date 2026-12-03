// Write a program that uses try...catch to handle an error when accessing an undefined variable.

function checkVariable() {
    try {
        console.log("Attempting to access undeclared variable...");

        // This variable has not been declared anywhere, triggering a ReferenceError
        console.log(userAge);

        // This line will be skipped because the error occurs above
        console.log("Variable accessed successfully.");
    } catch (error) {
        // Handle the error gracefully without crashing the program
        console.error("An error occurred!");
        console.error("Error Name:", error.name);       // ReferenceError
        console.error("Error Message:", error.message); // userAge is not defined
    } finally {
        // Optional: This block always runs whether an error occurred or not
        console.log("Execution of try...catch block completed.");
    }
}

// Run the function
checkVariable();

console.log("The rest of the program continues normally.");