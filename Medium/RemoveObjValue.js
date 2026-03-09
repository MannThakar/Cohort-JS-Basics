const obj = { a: 0, b: null, c: "hello", d: undefined, e: 5 };
const payload = {};

Object?.entries(obj)?.forEach(([key, value]) => {
  if (value) {
    payload[key] = value;
  }
});

console.log(payload);
