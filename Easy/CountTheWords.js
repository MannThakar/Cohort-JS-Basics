const words = ["apple", "banana", "apple", "orange", "banana", "apple"];
const wordsCount = {};

words?.forEach((word) => {
  if (wordsCount?.hasOwnProperty(word)) {
    wordsCount[word] = wordsCount[word] + 1;
  } else {
    wordsCount[word] = 1;
  }
});

console.log(wordsCount);
