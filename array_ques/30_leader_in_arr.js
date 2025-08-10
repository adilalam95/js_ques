function leader(arr){
    let ans = []

    for(let i = 0 ; i < arr.length ; i++){
        let leader = true
        for(let j = i + 1 ; j < arr.length ; j++){
            if(arr[j] > arr[i]) leader = false
        }
        if(leader) ans.push(arr[i])
    }
    return ans
}

function leader2(arr){
    let ans = []
    let max = arr[arr.length - 1]
    ans.push(max)
    for(let i = arr.length - 2 ; i >= 0 ; i--){
        if(arr[i] > max){
            max = arr[i]
            ans.push(max)
        }
    }
    return ans.sort((a,b) => b - a)
}

// https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/

/**
 * @param {number[]} arr
 * @return {number[]}
 */
var replaceElements = function(arr) {
    let ans = []
    let max = arr[arr.length - 1]
    ans.push(-1)
    for(let i = arr.length - 1 ; i > 0 ; i--){
        max = Math.max(arr[i] , max)
        ans.push(max)
    }

    return ans.sort((a, b)=> b -a)
};
console.log(replaceElements([10 ,22, 12, 3, 0 , 6]))