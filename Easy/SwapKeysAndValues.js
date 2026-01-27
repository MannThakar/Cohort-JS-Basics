const demo = { a: "x", b: "y", c: "z" };
const ans = {};

Object?.entries(demo)?.forEach(([key, value]) => {
  ans[value] = key;
});

console.log(ans);
