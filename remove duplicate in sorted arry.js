let arr = [1, 2, 2, 3, 4, 4, 4, 5, 5];
let j = 0;
for (let i = 1; i < arr.length; i++) {
  if (arr[j] !== arr[i]) {
    j++;
    arr[j] = arr[i];
  }
}
arr.length = j + 1;
console.log(arr);
