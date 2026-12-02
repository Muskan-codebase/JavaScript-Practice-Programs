// Create a class User with a getter and setter for email that converts the email to lowercase before storing it.

class User {
    constructor(name, email) {
        this.name = name;
        this.email = email; // Automatically invokes the setter below
    }

    get email() {
        return this._email;
    }

    set email(newEmail) {
        if (typeof newEmail !== "string" || !newEmail.includes("@")) {
            console.error("Please enter a valid email address.");
            return;
        }
        this._email = newEmail.trim().toLowerCase();
    }
}

// Example usage
const user = new User("Muskan", "  Muskan.Mujavar@Example.COM  ");
console.log(user.email); // Output: muskan.mujavar@example.com

// Updating email later via the setter
user.email = "New.Email@Domain.ORG";
console.log(user.email); // Output: new.email@domain.org