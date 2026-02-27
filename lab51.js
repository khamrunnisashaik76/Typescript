function greet(name, title) {
    if (title === void 0) { title = "Mr./Ms."; }
    if (title) {
        return "Hello,".concat(title, " ").concat(name, "!");
    }
    else {
        return "Hello, ".concat(name, "!");
    }
}
console.log(greet("Noureen"));
console.log(greet("Sita", "Dr."));
