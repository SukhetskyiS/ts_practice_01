interface User {
  id: string | number;
  name: string;
  age?: number;
}

function greetUser(user: User): string {
  if (user.age) {
    return `Привет,${user.name}, тебе ${user.age} лет.`;
  }
  return `Привет, ${user.name}.`;
}

let user1: User = { id: 1, name: "Алексей", age: 30 };
let user2: User = { id: 2, name: "Мария" };
let user3: User = { id: 3, name: "Иван", age: 25 };

console.log(greetUser(user1)); // Привет, Алексей, тебе 30 лет.
console.log(greetUser(user2)); // Привет, Мария.
console.log(greetUser(user3)); // Привет, Иван, тебе 25 лет.
