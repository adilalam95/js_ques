/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */


var subarraySum = function(nums, k) {
    let map = {}
    map[0] = 1
    let prevSum = 0
    let count = 0

    for(let num of nums){
        prevSum += num
        let remove = prevSum - k

        count += map[remove] || 0
        map[prevSum] = (map[prevSum] || 0) + 1
    }

    return count
};