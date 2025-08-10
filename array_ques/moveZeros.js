var moveZeroes = function(nums) {
    
    let index = 0 

    for(let i = 0 ; i < nums.length ; i++){
        if(nums[i] != 0){
            nums[index] = nums[i]
            index++
        }
    }

    nums.fill(0,index , nums.length)
};

// optimal

let optimalMoveZeroes = function(nums){
   let j = -1
   for(let i = 0 ;i < nums.length ; i++){
    console.log(nums[i])
    if(nums[i] == 0){
        j = i
        break
    }
   }

   console.log(j)
   if(j == -1){
    return
   }

   for(let i = j + 1 ; i < nums.length ; i++){
    console.log(i)
    if(nums[i] != 0){

        let temp = nums[j]
        nums[j] = nums[i]
        nums[i] = temp
        j++
    }
   }
}

let arr = [1]
optimalMoveZeroes(arr)
console.log(arr)