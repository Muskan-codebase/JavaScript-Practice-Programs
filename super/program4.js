// Create a parent class Employee with a method getDetails(). Override the method in the child class Manager and reuse the parent method using super.

class Employee {

    constructor(name, salary) {
        this.name = name;
        this.salary = salary
    }

    getDetails() {
        console.log(`Name: ${this.name}`);
        console.log(`Salary: ${this.salary}`);
    }
}

class Manager extends Employee {

    constructor(name, salary, department) {
        super(name, salary);
        this.department = department;
    }

    getDetails() {
        super.getDetails();
        console.log(`Department: ${this.department}`);
    }

}

let emp = new Employee("Muskan Mujavar", 20000);
let manager = new Manager("David", 50000, "IT");
emp.getDetails();
console.log("\n");
manager.getDetails();