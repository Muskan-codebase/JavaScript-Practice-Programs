// Create a parent class Person with a constructor accepting name. Create a child class Student and use super() to initialize the name.

class Person {

    constructor(name, age, address) {
        this.name = name;
        this.age = age;
        this.address = address;
    }
}

class Student extends Person {

    constructor(name, age, address, rollNo, college, university, cgpa) {
        super(name, age, address);
        this.rollNo = rollNo;
        this.college = college;
        this.university = university;
        this.cgpa = cgpa;
    }

    showStudentDetails() {
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`Address: ${this.address}`);
        console.log(`Roll No: ${this.rollNo}`);
        console.log(`College" ${this.college}`);
        console.log(`University: ${this.university}`);
        console.log(`CGPA: ${this.cgpa}`);
    }
}

let std1 = new Student("Muskan Mujavar", 24, "Swragate, Pune - 411042", 12009, "AICAIT", "Dr.P.A.Inamdar University", 9.36);
std1.showStudentDetails();