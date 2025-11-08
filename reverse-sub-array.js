let arr = [1];
let k = 3;
let p = Math.floor(arr.length / k);
let it = 0;
let i = 0;
console.log(p);

let j = k - 1;
while (it < p) {
  let m = i;
  let n = j;
  while (m < n) {
    [arr[i], arr[j]] = [arr[j], arr[i]];
    m++;
    n--;
  }
  i = i + k;
  j = j + k;
  it++;
}

if (i < arr.length) {
  j = arr.length - 1;
  while (i < j) {
    [arr[i], arr[j]] = [arr[j], arr[i]];
    i++;
    j--;
  }
}

console.log(i);
console.log(arr);
