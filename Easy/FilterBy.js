const values = { a: 20, b: 60, c: 40, d: 90 };
const ans = {};

Object?.entries(values)?.forEach(([key, value]) => {
  if (value > 50) {
    ans[key] = value;
  }
});

console.log(ans);
