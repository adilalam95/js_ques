/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function(nums, k) {
  let count = 0
  let sum = 0
  let map = {}
  map[0] = 1
  for(let i = 0 ; i < nums.length ; i++){
    sum += nums[i]
    let rem = sum - k

    if(map[rem] !== undefined){
        count += map[rem]
    }

    map[sum] = (map[sum] || 0) + 1


  }

  return count
};

// https://leetcode.com/problems/subarray-sum-equals-k/