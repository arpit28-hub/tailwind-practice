let arr = [7, 10, 13, 6, 7, 10];
let min = Infinity;
let total_profit = 0;
let profit = 0;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] < min) {
    min = arr[i];
    total_profit = total_profit + profit;
    profit = 0;
  }
  if (arr[i] - min > profit) {
    profit = arr[i] - min;
  }
}
console.log(total_profit + profit);
