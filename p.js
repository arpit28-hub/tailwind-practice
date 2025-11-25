let nums = [1,1,1,1,0,0,0,1,1];
let k = 1;

let l = 0;           // left pointer
let zeroCount = 0;   // how many zeros inside window
let maxlen = 0;

for (let r = 0; r < nums.length; r++) {
  if (nums[r] === 0) {
    zeroCount++;
  }

  // if we have more than k zeros, shrink window
  while (zeroCount > k) {
    if (nums[l] === 0) {
      zeroCount--;
    }
    l++; // move left
  }

  // window length = r - l + 1
  maxlen = Math.max(maxlen, r - l + 1);
}

console.log(maxlen);
