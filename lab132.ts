class Student {
  public name: string;
  private rollNo: number;
  age: number;

  constructor(name: string, age: number, rollNo: number) {
    this.name = name;
    this.age = age;
    this.rollNo = rollNo;
  }

  showRollNo(): void {
    console.log("Roll No:", this.rollNo);
  }
}

const student2 = new Student("Saima", 21, 101);

// Allowed
console.log(student2.name);
student2.showRollNo();