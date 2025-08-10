function combinationSum(arr, target){
    let result = []
 findCombination(0, arr, target, result, [])
 return result
}
/*
Problem: Find all combinations of numbers that sum up to target, where numbers can be used multiple times

Example: arr = [2,3,6,7], target = 7

Approach:
1. For each number at current index, we have 2 choices:
   a) Pick the number multiple times until target becomes too small (target < num)
   b) Skip the number and move to next index
   
2. When we pick a number:
   - Add it to current combination (ds)
   - Reduce target by that number
   - Stay at same index (to allow picking same number again)
   - Backtrack by removing number after recursion

3. When we skip a number:
   - Move to next index
   - Target remains same
   
4. Base cases:
   - If target becomes 0: We found a valid combination, add to result
   - If index reaches array length: Return as we've processed all numbers

For target=7, arr=[2,3,6,7]:
- [2,2,3] : Pick 2 twice, then 3 once
- [7] : Pick 7 once

Time Complexity: O(2^t * k) where t is target and k is avg length of combination
Space Complexity: O(k * x) where k is avg length and x is number of combinations
*/

function findCombination(index, arr , target, result , ds){
    if(index === arr.length){
        // If target becomes 0, we've found a valid combination that sums to target
        if(target === 0){
            // Create a copy of current combination and add to results array
            // Using spread operator to avoid reference issues
            result.push([...ds])
        }
        // Return since we've either:
        // 1. Found a valid combination (target=0) or
        // 2. Target is not 0 but we've processed all numbers (dead end)
        return
    }
    // If current number can be picked (not too large for target)
    if(arr[index] <= target){
        // Pick current number
        ds.push(arr[index])
        // Recursively explore further combinations
        findCombination(index, arr, target - arr[index], result, ds)
        // Backtrack: Remove current number after recursion
        // This mean the current number is not picked and we are backtracking to the previous state
        ds.pop()
    }
    // Move to next number
    findCombination(index + 1, arr, target, result, ds)
}

console.log(combinationSum([2,3,6,7], 7))