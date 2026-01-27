const common = { x: [1, 2, 3], y: [2, 3, 4], z: [4, 5] };
const unique = [];

Object.values(common).forEach((values) => {
  values.forEach((value) => {
    if (!unique.includes(value)) {
      unique.push(value);
    }
  });
});

console.log(unique);
