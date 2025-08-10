function bruteForce(arr){
    for (let i = 0; i < arr.length; i++) {
        let count = 0
        for (let j = 0; j < arr.length; j++) {
            if(arr[i] === arr[j]){
                count++
            }
        }
        if(count === 1){
            return arr[i]
        }
    }
}

function betterOne(arr){
    let hashArr = []
    for(let i = 0 ; i < arr.length ;i ++){
        hashArr[arr[i]] = (hashArr[arr[i]] || 0) + 1
    }
    for(let i = 0 ; i < arr.length ;i ++){
        if(hashArr[i] === 1){
            return i
        }
    }
}

function withMap(arr){
let map  = {}
for (let i = 0 ; i < arr.length ; i ++){
    map[arr[i]] = (map[arr[i]] || 0) + 1
}

console.log(map)
for(let key in map){
    if(map[key] === 1){
        return key
    }
}
}

function withXor(arr){
    let xor = 0
    for (let i = 0; i < arr.length; i++) {
        xor = xor ^ arr[i]
    }
    return xor
}


const arr = [2, 2, 1, 3, 3]
console.log(bruteForce(arr))
console.log(betterOne(arr))
console.log(withMap(arr))
console.log(withXor(arr))