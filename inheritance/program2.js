// Create a parent class Person and a child class Student with additional properties.

class Person {

    Intro(name, age, address) {
        console.log(`Name: ${name}`);
        console.log(`Age: ${age}`);
        console.log(`Address: ${address}`);
    }
}

class Student extends Person {

    studentDetails(rollNo, college, university) {
        console.log(`Name: ${rollNo}`);
        console.log(`Age: ${college}`);
        console.log(`Address: ${university}`);
    }
}

let student1 = new Student();
student1.Intro("Muskan Mujavar", 23, "Swargate, Pune - 411042");
student1.studentDetails(12009, "Allana Institute of Computer Applications & IT", "Dr.P.Inamdar University");
