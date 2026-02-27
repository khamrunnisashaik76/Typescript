function greet(name: string, title?: string): string {
  if (title) {
    return `Hello, ${title} ${name}!`;
  }
  return `Hello, ${name}!`;
}
console.log(greetUser("Ruhi"));
console.log(greetUser("Rahul", "Dr."));
