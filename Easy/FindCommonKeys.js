const common1 = { b: 2, a: 3, z: 2 };
const common2 = { b: 4, c: 5, d: 6, a: 2 };

const commonArr1 = Object?.keys(common1);
const commonArr2 = Object?.keys(common2);

const common = [];

commonArr1?.map((element) => {
  if (commonArr2?.includes(element)) {
    console.log(element);
    common.push(element);
  }
});

console.log("✌️common --->", common);
