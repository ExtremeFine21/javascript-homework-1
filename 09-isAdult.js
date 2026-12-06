// Завдання 9. Перевірка повноліття
// Звичайна функція
function isAdult(age) {
  return age >= 18;
}

// Стрілкова функція
const isAdultArrow = (age) => age >= 18;

console.log(isAdult(20)); // true
console.log(isAdultArrow(16)); // false
