// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

function findOutlier(numbers) {
  let evens = [];
  let odds = [];

  for (let number of numbers) {
    if (number % 2 === 0) {
      evens.push(number);
    } else {
      odds.push(number);
    }
  }

  return evens.length === 1 ? evens[0] : odds[0];
}

console.log(findOutlier([2, 4, 0, 100, 4, 11, 2602, 36]));
// ->  11 (the only odd number)
console.log(findOutlier([160, 3, 1719, 19, 11, 13, -21]));
// ->  160 (the only even number)
