/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNumber = function (nums) {
    let map = new Map();
    for (let i = 0; i < nums.length; i++) {
        if (map.get(nums[i])) map.set(nums[i], false);
        else map.set(nums[i], true);
    }
    for (let j = 0; j < nums.length; j++) {
        if (map.get(nums[j])) return nums[j];
    }
};