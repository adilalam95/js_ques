function bruteForce(arr){
    let max = 0
    let left = 0
    let right = 0
    for(let i = 0 ; i < arr.length ; i++){
        let sum = 0
        for(let j = i ; j < arr.length ; j++){
            sum += arr[j]
            // max = Math.max(max, sum)
            if(sum > max){
                max = sum
                left = i
                right = j
            }
        }
    }

    return arr.slice(left, right + 1)
}
// kadane's algorithm
function kadane(arr){
    let max = null 
    let sum = 0
    let left = 0
    let right = 0
    for ( let i = 0 ; i < arr.length ; i++){
        sum += arr[i]
        if(sum > max){
            max = sum
            right = i
        }
        if(sum < 0){
            sum = 0
            left = i + 1
        }
    }
    return arr.slice(left, right + 1)
}

let arr = [-2,-3,4,-1,-2,1,5,-3]
let arr2 = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
console.log(bruteForce(arr2))
console.log(kadane(arr2))