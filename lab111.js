var students = [
    { name: "Aliza", marks: 85 },
    { name: "Banu", marks: 90 },
    { name: "Ruhi", marks: 78 },
];
students.forEach(function (student) {
    console.log("Name: ".concat(student.name, ", Marks: ").concat(student.marks));
});
