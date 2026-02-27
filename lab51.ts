function greetUser(name: string, title: string = "Mr./Ms."): string {
    if(title){
        return `Hello,${title} ${name}!`
    }else{

  return `Hello, ${name}!`;
    }
}
console.log(greetUser("Noureen"));
console.log(greetUser("Sita", "Dr."));
