function twoSum(arr , target){
    let map = {}
    for(let i = 0 ; i < arr.length ; i++){
        let complement = target - arr[i]
        if(map[complement] !== undefined){
            return [map[complement] , i]
        }
        map[arr[i]] = i
    }
    return []
}

let arr = [2,7,11,15]
let target = 9

console.log(twoSum(arr , target))