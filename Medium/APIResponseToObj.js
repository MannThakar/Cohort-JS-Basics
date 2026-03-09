const response = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];

const obj = {};

response?.map((element) => {
  obj[element?.id] = element?.name;
});

console.log("element", obj);
