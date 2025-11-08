const arr1 = [1, 2, 3, 4, 5, 55, 555, 555];
const arr2 = [2, 4, 6, 7, 8, 11, 22, 33];
const final = [];
// final[0] = 1;
// console.log(final)
let i = 0;
let j = 0;
let k = 0;
while (arr1[i] < arr1.length && arr2[j] < arr2.length) {
  if (arr1[i] < arr2[j]) {
    if (final[final.length - 1] !== arr1[i]) {
      final[k] = arr1[i];
      i++;
      k++;
    }
  } else if (arr1[i] > arr2[j]) {
    if (final[final.length - 1] !== arr2[j]) {
      final[k] = arr2[j];
      j++;
      k++;
    }
  } else {
    if (final[final.length - 1] !== arr2[j]) {
      i++;
      j++;
      k++;
    }
  }
}

while (i < arr1.length) {
  final[k] = arr1[i];
  i++;
  k++;
}

while (j < arr2.length) {
  final[k] = arr2[j];
  j++;
  k++;
}

console.log(final);
