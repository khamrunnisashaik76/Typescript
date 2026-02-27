type Operation = (a: number, b: number) => number;
const Addition: Operation = (a, b) => a + b;
const Multiplication: Operation = (a, b) => a * b;
console.log("Addition:", add(7, 3));
console.log("Multiplication:", multiply(7, 3));
