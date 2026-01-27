const transactions = [
  { user: "A", amount: 100 },
  { user: "B", amount: 200 },
  { user: "A", amount: 121 },
];

const totalAmount = {};

transactions?.forEach((element) => {
  totalAmount[element?.user] =
    (totalAmount[element?.user] || 0) + element?.amount;
});

console.log(totalAmount);
