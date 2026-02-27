function greetUser(name, title) {
    if (title) {
        return "Hello, ".concat(title, " ").concat(name, "!");
    }
    return "Hello, ".concat(name, "!");
}
console.log(greetUser("Ruhi"));
console.log(greetUser("Rahul", "Dr."));
