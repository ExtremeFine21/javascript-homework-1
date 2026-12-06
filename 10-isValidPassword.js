// Завдання 10. Перевірка довжини пароля
// Звичайна функція
function isValidPassword(password) {
  return typeof password === "string" && password.length >= 8;
}

// Стрілкова функція
const isValidPasswordArrow = (password) =>
  typeof password === "string" && password.length >= 8;

console.log(isValidPassword("myPassword123")); // true
console.log(isValidPasswordArrow("1234")); // false
