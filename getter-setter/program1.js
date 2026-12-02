// Create a class Person with a getter that returns the person's full name.

class Person {

    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }

    get fullName() {
        return this.firstName + " " + this.lastName;
    }
}

let obj = new Person("Muskan", "Mujavar");
console.log(obj.fullName);