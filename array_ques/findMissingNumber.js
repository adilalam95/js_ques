function findMissingNumber(arr , N){
    for (let i = 1; i <= N; i++) {
        let flag = 0
        for( let j = 0 ; j < arr.length ; j++){
            if(arr[j] === i){
                flag = 1
                break
            }
        }

        if(flag === 0){
            return i
        }
    }

    return 0
}

// better solution
function findMissingNumber2(arr , N){
    let hashArr = new Array(N + 1).fill(0)

    for (let i =0 ;i < arr.length ; i++){
        hashArr[arr[i]] = 1
    }

    for (let i = 1; i <= N; i++) {
        if(hashArr[i] === 0){
            return i
        }
    }

    return 0
}

// optimal solution Sum

function optimalSumSol(arr , N){
    let sum = N * (N + 1) / 2

    for (let i = 0; i < arr.length; i++) {
        sum -= arr[i]
    }

    return sum
}

// optimal sol with xor

function optimalXorSol(arr , N){
    let xor1 = 0
    let xor2 = 0
    for (let i = 0 ; i < N - 1 ;i++){
        xor2 = xor2 ^ arr[i]
        xor1 = xor1 ^ ( i + 1)
    }
    xor1 = xor1 ^ N

    return xor1 ^ xor2
}

function findMissingNumber(arr, N) {
    let xor1 = 0; // XOR of all numbers from 1 to N
    let xor2 = 0; // XOR of all elements in the given array

    // Compute XOR for numbers from 1 to N
    for (let i = 1; i <= N; i++) {
        xor1 = xor1 ^ i;
    }

    // Compute XOR for elements in the array
    for (let i = 0; i < N - 1; i++) {
        xor2 = xor2 ^ arr[i];
    }

    // XORing xor1 and xor2 gives the missing number
    return xor1 ^ xor2;
}

let arr = [1,2,4 ,5]
let N = 5
console.log(findMissingNumber(arr , N))
console.log(findMissingNumber2(arr , N))
console.log(optimalSumSol(arr , N))
console.log(optimalXorSol(arr , N))