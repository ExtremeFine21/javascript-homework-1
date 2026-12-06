// Завдання 1. Підрахунок загальної суми чека
function calculateTotal(prices) {
  return prices.reduce((total, price) => total + price, 0);
}

const prices = [120, 250, 390];
console.log("Загальна сума чека:", calculateTotal(prices)); // 760
