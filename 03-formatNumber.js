// Завдання 3. Форматування числа
// Звичайна функція
function formatNumber(number) {
  return Number(number).toFixed(2);
}

// Стрілкова функція
const formatNumberArrow = (number) => Number(number).toFixed(2);

console.log(formatNumber(12.345)); // "12.35"
console.log(formatNumberArrow(7)); // "7.00"
