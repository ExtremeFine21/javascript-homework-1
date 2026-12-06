// Завдання 11. Пошук більшого з двох чисел
// Звичайна функція
function getMax(a, b) {
  return a > b ? a : b;
}

// Стрілкова функція
const getMaxArrow = (a, b) => (a > b ? a : b);

console.log(getMax(10, 25)); // 25
console.log(getMaxArrow(41, 19)); // 41
