const revenue = [
  { id: 1, category: "electronics", price: 100 },
  { id: 2, category: "clothes", price: 50 },
  { id: 3, category: "electronics", price: 200 },
];

const revenuePerCategory = {};

revenue?.forEach((element) => {
  revenuePerCategory[element?.category] =
    (revenuePerCategory[element?.category] || 0) + element?.price;
});

console.log(revenuePerCategory);
