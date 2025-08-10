//brute
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var majorityElement1 = function(nums) {
    const ans = [];
    const seen = new Set();
    const threshold = Math.floor(nums.length / 3);
    
    for (let i = 0; i < nums.length; i++) {
        const num = nums[i];
        // Skip if we've already processed this number
        if (seen.has(num)) continue;
        
        // Count occurrences of num
        let count = 0;
        for (let j = 0; j < nums.length; j++) {
            if (nums[j] === num) count++;
        }
        
        // If count exceeds threshold, add to result
        if (count > threshold) {
            ans.push(num);
        }
        
        // Mark this number as processed
        seen.add(num);
    }
    
    return ans;
};



// better
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var majorityElement2 = function(nums) {
    let ans = []
    let map = {}
    let mim = Math.floor(nums.length / 3) + 1
    for(let i = 0 ; i < nums.length ; i++){
       map[nums[i]] = (map[nums[i]] || 0) + 1;

       if(map[nums[i]] === mim){
        ans.push(nums[i])
       }
    }

    return ans.sort()
};

// optimal

var majorityElement = function(nums) {
    // Step 1: Find candidates
    let candidate1 = null, candidate2 = null;
    let count1 = 0, count2 = 0;
    
    for (let num of nums) {
        if (candidate1 === num) {
            count1++;
        } else if (candidate2 === num) {
            count2++;
        } else if (count1 === 0) {
            candidate1 = num;
            count1 = 1;
        } else if (count2 === 0) {
            candidate2 = num;
            count2 = 1;
        } else {
            count1--;
            count2--;
        }
    }
    
    // Step 2: Count actual occurrences
    count1 = 0;
    count2 = 0;
    for (let num of nums) {
        if (num === candidate1) count1++;
        if (num === candidate2) count2++;
    }
    
    // Step 3: Check if candidates are majority elements
    const ans = [];
    const threshold = Math.floor(nums.length / 3);
    if (count1 > threshold) ans.push(candidate1);
    if (count2 > threshold && candidate2 !== candidate1) ans.push(candidate2);
    
    return ans;
};