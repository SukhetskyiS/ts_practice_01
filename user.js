function greetUser(user) {
    if (user.age) {
        return "\u041F\u0440\u0438\u0432\u0435\u0442,".concat(user.name, ", \u0442\u0435\u0431\u0435 ").concat(user.age, " \u043B\u0435\u0442.");
    }
    return "\u041F\u0440\u0438\u0432\u0435\u0442, ".concat(user.name, ".");
}
var user1 = { id: 1, name: "Алексей", age: 30 };
var user2 = { id: 2, name: "Мария" };
var user3 = { id: 3, name: "Иван", age: 25 };
console.log(greetUser(user1)); // Привет, Алексей, тебе 30 лет.
console.log(greetUser(user2)); // Привет, Мария.
console.log(greetUser(user3)); // Привет, Иван, тебе 25 лет.
