function recurPermute(nums ,ds, ans , freq){
    if(ds.length == nums.length){
        ans.push([...ds])
        return
    }
    for (let i = 0; i < nums.length; i++) {
        if(freq[i]) continue
        freq[i] = true
        ds.push(nums[i])
        recurPermute(nums,ds,ans,freq)
        ds.pop()
        freq[i] = false
    }
}

const permute = function(nums) {
    let ans = []
    let ds = []
    let freq = [] // boolean
    recurPermute(nums,ds,ans,freq)
    return ans
}

console.log(permute([1,2,3 ,4 , 5]))