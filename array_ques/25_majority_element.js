function bruteForce(arr){
    let max = Math.floor(arr.length / 2)
    let map = {}

    for(let i = 0 ; i < arr.length ; i++){
       map[arr[i]] = map[arr[i]] + 1 || 1
       if(map[arr[i]] > max){
        return arr[i]
       }
    }
    for(let key in map){
        if(map[key] > max){
            return key
        }
    }

    return -1
}

// Moore's Voting Algorithm

function mooreVoting(arr){
    let count = 0
    let element = 0

    for(let i = 0 ; i < arr.length ; i++){
        if(count === 0){
            element = arr[i]
            count = 1
        }else if(arr[i] === element){
            count++
        }else{
            count--
        }
    }

    let count1 = 0
    for(let i = 0 ; i < arr.length ; i++){
        if(arr[i] === element){
            count1++
        }
    }

    if(count1 > Math.floor(arr.length / 2)){
        return element
    }

    return -1
}

let arr = [7,7,5,7,5,1,5,7,5,5,7,7,5,5,5,5]
console.log(bruteForce(arr))
console.log(mooreVoting(arr))