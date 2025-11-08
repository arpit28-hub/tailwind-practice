// console.log("hello")
let arr = [4, 2, 8, 1, 5, 7];
let sum1 = 0;
let sum2 = 0;
let sum3 = 0;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] > sum1) {
    sum3 = sum2;
    sum2 = sum1;
    sum1 = arr[i];
  } else if (arr[i] < sum1 && arr[i] > sum2) {
    sum3 = sum2;
    sum2 = arr[i];
  } else if (arr[i] < sum2 && arr[i] > sum3) {
    sum3 = arr[i];
  }
}

console.log(sum1*sum2*sum3)
