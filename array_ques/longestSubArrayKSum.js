function bruteForce(arr , k){
    let maxLength = 0

    for ( let i = 0 ; i < arr.length ; i++){
        for(let j = i ; j < arr.length ; j++){
            let sum = 0
            for(let k = i ; k <= j ; k++){
                sum += arr[k]
            }
            if(sum === k){
                maxLength = Math.max(maxLength , j - i + 1)
            }
        }
    }
    return maxLength
}


function betterSol(arr , k){ 
    let maxLength = 0

    for ( let i = 0 ; i < arr.length ; i++){
        let sum = 0
        for(let j = i ; j < arr.length ; j++){
            sum += arr[j]
            if(sum === k){
                maxLength = Math.max(maxLength , j - i + 1)
            }
        }
    }
    return maxLength
}

// with two pointer

function twoPointer(arr , k){
    let maxLength = 0
    let left = 0
    let right = 0
    let sum = arr[0]

    while( right < arr.length){
        while(left <= right && sum > k){
            sum -= arr[left]
            left++
        }
        if(sum === k){
            maxLength = Math.max(maxLength , right - left + 1)
        }
        right++
        if(right < arr.length){
            sum += arr[right]
        }

       
    }
    return maxLength
}
let arr = [1 , 2, 3, 1 ,1 ,1, 1, 4, 2, 3]
let k = 6

console.log(bruteForce(arr , k))
console.log(betterSol(arr , k))
console.log(twoPointer(arr , k))