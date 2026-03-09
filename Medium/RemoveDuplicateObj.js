const repetitiveObj = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
  { id: 1, name: "A" },
];
const uniqueObj = [];
repetitiveObj?.forEach((element) => {
  console.log(uniqueObj?.some((el) => el?.id !== element?.id));
  if (uniqueObj?.some((el) => el?.id !== element?.id)) {
    console.log("first");
    uniqueObj?.push(element);
  }
});
console.log("✌️uniqueObjs ----->", uniqueObj);
