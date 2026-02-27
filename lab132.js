var Student = /** @class */ (function () {
    function Student(name, age, rollNo) {
        this.name = name;
        this.age = age;
        this.rollNo = rollNo;
    }
    Student.prototype.showRollNo = function () {
        console.log("Roll No:", this.rollNo);
    };
    return Student;
}());
var student2 = new Student("Saima", 21, 101);
// Allowed
console.log(student2.name);
student2.showRollNo();
