// Завдання 6. Обчислення відсотка від числа
// Звичайна функція
function getProcent(number, procent) {
  return (number * procent) / 100;
}

// Стрілкова функція
const getProcentArrow = (number, procent) => (number * procent) / 100;

console.log(getProcent(200, 15)); // 30
console.log(getProcentArrow(500, 10)); // 50
