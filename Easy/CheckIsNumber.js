const obj = { a: 1, b: 2, c: 3 };
let isNumber = true;
Object?.values(obj)?.forEach((element) => {
  if (isNaN(element)) {
    console.log(element);
    isNumber = false;
    return;
  }
});

console.log(isNumber, "isNumber");
