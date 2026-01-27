const student = { name: "Rahul", age: 23, city: "Noida" };
const allowedKeys = ["name"];
const ans = {};

Object.entries(student)?.forEach(([key, value]) => {
  if (allowedKeys?.includes(key)) {
    ans[key] = value;
  }
});

console.log(ans);
