var threeSum1 = function(nums) {
    let set = new Set();
    
    for (let i = 0; i < nums.length - 2; i++) {
        for (let j = i + 1; j < nums.length - 1; j++) {
            for (let k = j + 1; k < nums.length; k++) {
                if (nums[i] + nums[j] + nums[k] === 0) {
                    // Create triplet and sort it
                    let triplet = [nums[i], nums[j], nums[k]].sort((a, b) => a - b);
                    // Convert to string for Set uniqueness
                    let tripletStr = triplet.join(',');
                    set.add(tripletStr);
                }
            }
        }
    }
    
    // Convert Set to array of triplets
    let ans = [];
    for (let tripletStr of set) {
        // Convert string back to array of numbers
        ans.push(tripletStr.split(',').map(Number));
    }
    
    return ans;
};


// better

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(arr) {
    let st = new Set();
    let ans = [];
    let n = arr.length
    for (let i = 0; i < n; i++) {
        let hashset = new Set();
        for (let j = i + 1; j < n; j++) {
            //Calculate the 3rd element:
            let third = -(arr[i] + arr[j]);

            //Find the element in the set:
            if (hashset.has(third)) {
                let temp = [arr[i], arr[j], third];
                temp.sort((a, b) => a - b);
                ans.push(temp);
            }
            hashset.add(arr[j]);
        }
    }

    //store the set in the answer:
    let set  = new Set(ans.map(JSON.stringify));
    ans = Array.from(set).map(JSON.parse);
    return ans;
};

// optimal

var threeSum2 = function(nums) {
    let ans = []
    nums.sort((a ,b)=>a - b)
    for(let i = 0 ; i < nums.length ; i++){
        if(i > 0 && nums[i] === nums[i -1]) continue

        let j = i +1
        let k = nums.length - 1
        while(j < k){
            let sum = nums[i] + nums[j] + nums[k]
            if(sum < 0){
                j++
            }else if( sum > 0){
                k--
            }else{
                let temp = [nums[i] , nums[j] , nums[k]]
                ans.push(temp)
                j++
                k--
                while(j < k && nums[j] === nums[j-1]) j++
                while( j< k && nums[k] === nums[k + 1]) k--
            }
        }
    }

    return ans
};