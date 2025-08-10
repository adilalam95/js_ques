/**
 * Generates all permutations of the given array `nums` starting from the current `index`.
 * 
 * This function uses backtracking to swap elements and generate permutations.
 * 
 * @param {number} index - The current index from which to generate permutations.
 * @param {number[]} nums - The array of numbers to permute.
 * @param {number[][]} ans - The array to store all generated permutations.
 */

function recurPermute(index , nums , ans){
    if ( index == nums.length){
        
        ans.push([...nums])
        return
    }

    for ( let i = index ; i < nums.length ; i++){
        swap(i , index , nums)
        recurPermute(index + 1 , nums , ans)
        swap(i , index , nums)
    }
}

function swap(i , j , nums){
    let temp = nums[i]
    nums[i] = nums[j]
    nums[j] = temp
}

function permute(nums){
    let ans = []
    recurPermute(0 , nums , ans)
    return ans
}

console.log(permute([1, 2, 3]))