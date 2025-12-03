// let nums = [2, 7, 11, 15];
// let nums = [2, 7, 11, 15];
// let nums = [2, 7, 11, 15];
let nums = [2, 7, 13, 15];
let target = 20;

var twoSum = function (nums, target) {
  let map = new Map();

  for (let i = 0; i < nums.length; i++) {
    let diff = target - nums[i];
    if (map.has(diff)) return [map.get(diff), i];

    map.set(nums[i], i);
  }
};
console.log(twoSum(nums, target));
