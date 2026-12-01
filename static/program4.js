// Create a class Employee with a static method that returns the company's name.

class Employee {

    constructor(name, role) {
        this.name = name;
        this.role = role;
    }

    employeeName() {
        console.log(`${this.name} - ${this.role}`);
    }

    static companyName() {
        return "Al Tharwaneya Integrated Solutions (ATIS)"
    }
}

let employee1 = new Employee("Muskan Mujavar", "NodeJS Developer");
let employee2 = new Employee("Dolly Bisen", "Manual Tester");
let employee3 = new Employee("Akash Doundkar", "Flutter Developer");
employee1.employeeName();
employee2.employeeName();
employee3.employeeName();
console.log(Employee.companyName());
