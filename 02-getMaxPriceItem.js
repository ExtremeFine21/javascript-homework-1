// Завдання 2. Пошук найдорожчого товару
function getMaxPriceItem(items) {
  if (items.length === 0) return null;

  return items.reduce((maxItem, item) =>
    item.price > maxItem.price ? item : maxItem
  );
}

const items = [
  { name: "Мишка", price: 650 },
  { name: "Навушники", price: 1200 },
  { name: "Килимок", price: 350 }
];

console.log("Найдорожчий товар:", getMaxPriceItem(items)); // Навушники
