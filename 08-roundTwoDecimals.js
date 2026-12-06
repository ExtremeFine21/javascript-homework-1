// Завдання 8. Округлення до двох знаків після коми
// Звичайна функція
function roundTwoDecimals(number) {
  return Math.round((number + Number.EPSILON) * 100) / 100;
}

// Стрілкова функція
const roundTwoDecimalsArrow = (number) =>
  Math.round((number + Number.EPSILON) * 100) / 100;

console.log(roundTwoDecimals(3.14159)); // 3.14
console.log(roundTwoDecimalsArrow(9.876)); // 9.88
