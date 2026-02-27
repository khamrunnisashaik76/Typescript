var Student = /** @class */ (function () {
    function Student(id, name) {
        this.id = id;
        this.name = name;
    }
    return Student;
}());
var student1 = new Student(1, "Alice");
console.log("ID:", student1.id);
