// 1. Define a custom Error class
class InvalidEmailError extends Error {
    constructor(message) {
        super(message);
        this.name = "InvalidEmailError";
    }
}

// 2. Create the email validation function
function validateEmail(email) {
    // Basic email pattern: text@domain.extension
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || typeof email !== "string") {
        throw new InvalidEmailError("Email must be a non-empty string.");
    }

    if (!emailPattern.test(email)) {
        throw new InvalidEmailError(`"${email}" is not a valid email address.`);
    }

    return true;
}

// 3. Test the function with try...catch
function registerUser(email) {
    try {
        validateEmail(email);
        console.log(`Success: "${email}" is valid!`);
    } catch (error) {
        if (error instanceof InvalidEmailError) {
            console.error(`${error.name}: ${error.message}`);
        } else {
            console.error("Unexpected error:", error.message);
        }
    }
}

// Running test cases
registerUser("aarav@example.com"); // Outputs: Success: "aarav@example.com" is valid!
registerUser("invalid-email.com"); // Outputs: InvalidEmailError: "invalid-email.com" is not a valid email address.
registerUser("");                  // Outputs: InvalidEmailError: Email must be a non-empty string.
