let arr = [5, 0, 4, 0, 3, 2, 6, 8, 20];
let pos = 0;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] !== 0) {
    arr[pos] = arr[i];
    pos++;
  }
}

while (pos < arr.length) {
  arr[pos] = 0;
  pos++;
}

console.log(arr);

for (let i = 0; i < arr.length; i++) {
  for (let j = 0; j < arr.length - i - 1; j++) {
    if (arr[j] > arr[j + 1]) {
      [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
    }
  }
}

console.log(arr);


