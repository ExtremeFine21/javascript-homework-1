// Завдання 7. Форматування ціни
// Звичайна функція
function formatPrice(price) {
  return Number(price).toFixed(2) + " грн";
}

// Стрілкова функція
const formatPriceArrow = (price) => Number(price).toFixed(2) + " грн";

console.log(formatPrice(125)); // "125.00 грн"
console.log(formatPriceArrow(99.5)); // "99.50 грн"
