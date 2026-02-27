interface Student {
  name: string;
  marks: number;
}

const students: Student[] = [
  { name: "Aliza", marks: 85 },
  { name: "Banu", marks: 90 },
  { name: "Ruhi", marks: 78 },
];

students.forEach(student => {
  console.log(`Name: ${student.name}, Marks: ${student.marks}`);
});
