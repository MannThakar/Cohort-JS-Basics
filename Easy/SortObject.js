const alpha = { a: 3, b: 1, c: 2 };

Object.entries(alpha).sort(([, valA], [, valB]) => {
  return valA - valB;
});
