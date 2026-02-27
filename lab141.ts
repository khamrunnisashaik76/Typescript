class Student {
  readonly id: number;
  name: string;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }
}
const student1 = new Student(1, "Alice");
console.log("ID:", student1.id);