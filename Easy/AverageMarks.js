const student = { A: [80, 90], B: [70, 75, 85] };
const ans = {};
let max = -9999;
let maxKey = "";
Object?.entries(student)?.forEach(([key, value]) => {
  if (value?.length && Array?.isArray(value)) {
    let sum = 0;
    value?.forEach((val) => (sum += val));
    let avg = sum / value?.length;
    ans[key] = avg?.toFixed(2);
  }
});
console.log("✌️ans --->", ans);

Object?.entries(ans)?.forEach(([key, value]) => {
  if (value > max) {
    max = value;
    maxKey = key;
  }
});

console.log(maxKey);
