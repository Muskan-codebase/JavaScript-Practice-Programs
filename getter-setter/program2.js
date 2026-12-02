// Create a class Student with a setter that updates the student's marks.

class Student {

    constructor(name, rollNo, ...marks) {
        this.name = name;
        this.rollNo = rollNo;
        this.marks = marks;
    }

    set marks(newMarks) {

        if (!Array.isArray(newMarks)) {
            console.error("Marks must be an array!");
        } else if (newMarks.some((m) => typeof m !== "number" || Number.isNaN(m))) {
            console.error("Each mark must be in numeric format!");
        } else {
            this._marks = [...newMarks];
        }
    }

    get marks() {
        return this._marks;
    }
}

let obj = new Student("Muskan Mujavar", 12009, 65, 45, 72, 80, 92);
console.log(obj.marks);