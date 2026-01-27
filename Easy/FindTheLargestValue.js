const values = { a: 10, b: 50, c: 20 };
let max = -99999;
let ans = "";

Object?.entries(values)?.forEach(([key, value]) => {
  if (value > max) {
    max = value;
    ans = key;
  }
});

console.log(ans);
