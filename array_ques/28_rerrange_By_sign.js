// https://leetcode.com/problems/rearrange-array-elements-by-sign/

// brute force
var rearrangeArray = function(nums) {
    let postArr = []
    let negArr = []

    for(let i = 0 ; i < nums.length ; i++){
        if(nums[i] >= 0){
            postArr.push(nums[i])
        }else{
            negArr.push(nums[i])
        }
    }

    for(let i = 0 ; i < (nums.length / 2) ; i++){
        nums[2*i] = postArr[i]
        nums[2*i + 1] = negArr[i]
    }

    return nums
};

// optimal

var rearrangeArray2 = function(nums) {
    let posIndex = 0
    let negIndex = 1
    let ans = new Array(nums.length)
   
    for(let i = 0 ; i < nums.length ; i++){
       if(nums[i] >= 0){
           ans[posIndex] = nums[i]
           posIndex +=2
       }else{
           ans[negIndex] = nums[i]
           negIndex +=2
       }
    }
   
       return ans
   };


// pos != neg

function rearrangeArray3(nums) {
    let posArr = [];
    let negArr = [];
    
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] >= 0) {
            posArr.push(nums[i]);
        } else {
            negArr.push(nums[i]);
        }
    }
    
    if (posArr.length > negArr.length) {
        for (let i = 0; i < negArr.length; i++) {
            nums[2 * i] = posArr[i];      // Positive at even indices
            nums[2 * i + 1] = negArr[i];  // Negative at odd indices
        }
        let index = 2 * negArr.length;
        for (let i = negArr.length; i < posArr.length; i++) {
            nums[index] = posArr[i];
            index++;
        }
    } else {
        for (let i = 0; i < posArr.length; i++) {
            nums[2 * i] = posArr[i];      // Positive at even indices
            nums[2 * i + 1] = negArr[i];  // Negative at odd indices
        }
        let index = 2 * posArr.length;
        for (let i = posArr.length; i < negArr.length; i++) {
            nums[index] = negArr[i];
            index++;
        }
    }
    
    return nums;
}


console.log(rearrangeArray2([-1 , 2 , 3 , 4 , -3 , 1]))