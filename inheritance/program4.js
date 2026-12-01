// Create a parent class Employee and child classes Manager and Developer, each with their own methods.

class Employee {

    empDetails(empId) {
        console.log(`Employee Id: ${empId}`);
    }
}

class Manager extends Employee {

    managerDetails(name, profession, designation, salary) {
        console.log(`Name: ${name}`)
        console.log(`Profession: ${profession}`)
        console.log(`Designation: ${designation}`)
        console.log(`Salary: ${salary}`)
    }
}

class Developer extends Employee {

    devDetails(name, profession, designation, salary) {
        console.log(`Name: ${name}`)
        console.log(`Profession: ${profession}`)
        console.log(`Designation: ${designation}`)
        console.log(`Salary: ${salary}`)
    }
}

let employee1 = new Manager();
let employee2 = new Developer();
employee1.empDetails(10009);
employee1.managerDetails("Daniel", "Project Manager", "IT", 500000);
console.log("\n");
employee2.empDetails(10001);
employee2.devDetails("Muskan Mujavar", "Software Developer - NodeJS", "IT", 240000);