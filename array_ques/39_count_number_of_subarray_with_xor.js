function better(nums, k){
    let count = 0

    for(let i = 0 ; i < nums.length ; i++){
        let xor = 0
        for(let j = i ; j < nums.length ; j++){
            xor ^= nums[j]
            if(xor === k){
                count++
            }
        }
    }
    return count
}


function optimal(nums, k){
    let count = 0
    let xor = 0
    let map = new Map()
    map[0] = 1

    for(let i = 0 ; i < nums.length ; i++){
        xor ^= nums[i]
        let x = xor ^ k
        count += map[x] || 0
        map[xor] = (map[xor] || 0) + 1
    }

    return count
}

console.log(better([4, 2, 2, 6, 4], 6))
console.log(optimal([4, 2, 2, 6, 4], 6))