let majorityElement = function (nums) {
  let frequency = {};

  for (let i = 0; i < nums.length; i++) {
    frequency[nums[i]] = (frequency[nums[i]] || 0) + 1;
  }

  let maxCount = 0;
  let majority = nums[0];

  for (let key in frequency) {
    if (frequency[key] > maxCount) {
      maxCount = frequency[key];
      majority = Number(key);
    }
  }

  return majority;
};

let numstest = [2, 2, 2, 3, 3, 3, 3];
majorityElement(numstest);
