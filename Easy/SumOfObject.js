const expense = { food: [10, 20, 30], travel: [5, 15], bills: [40, 60] };

let combinedExpense = {};

Object.entries(expense)?.forEach(([key, value]) => {
  if (Array?.isArray(value)) {
    combinedExpense[key] = value?.reduce(
      (acc, currentValue) => currentValue + acc,
      0,
    );
  }
  return;
});

console.log("✌️combinedExpense --->", combinedExpense);
