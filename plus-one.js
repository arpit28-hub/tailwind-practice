let arr = [1, 2, 4];
let dec = 1;
sum = 0;
for (let i = arr.length - 1; i >= 0; i--) {
  sum = sum + arr[i] * dec;
  dec = dec * 10;
}

console.log(sum+1)
