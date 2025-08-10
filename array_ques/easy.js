// largest element in the array

function largestElement(arr){
    let max = arr[0]
    for (let i = 1; i < arr.length; i++) {
        if(arr[i] > max){
            max = arr[i]
        }
    }
    return max
}

function largestKthElement(arr , k){
    
}


function secondLargest(arr){
    let largest = arr[0]
    let secondLargest = -1

    for (let i = 1; i < arr.length; i++) {
        if(arr[i] > largest){
            secondLargest = largest
            largest = arr[i]
        }else if(arr[i] > secondLargest && arr[i] < largest){
            secondLargest = arr[i]
        }
    }
    return secondLargest
}
function secondMinimum(arr){
    let min = arr[0]
    let secondMinimum = Infinity
    for (let i = 1; i < arr.length; i++) {
        if(arr[i] < min){
            secondMinimum = min
            min = arr[i]
        }else if(arr[i] < secondMinimum && arr[i] > min){
            secondMinimum = arr[i]
        }   
    }
    return secondMinimum
}

function checkArraySorted(arr){
    for (let i = 1; i < arr.length; i++) {
        if(arr[i] < arr[i - 1]){
            return false
        }
    }
    return true
}

function removeDuplicate(arr){
  return [...new Set(arr)]
}

function sizeOfUniqueElement(arr){
    // return new Set(arr).size
    // for sorted array
    let i = 0
    for (let j = 1; j < arr.length; j++) {
        if(arr[i] !== arr[j]){
            i++
            arr[i] = arr[j]
        }
    }
    return i + 1
}

function leftRotateArrByOne(arr){
    let temp = arr[0]
    for (let i = 0; i < arr.length - 1; i++) {
        arr[i] = arr[i + 1]
    }
    arr[arr.length - 1] = temp
}



function main(){
    // let arr = [10, 20, 30 , 10 ,20]
    let arr = [1 ,1, 2,2,2,3,3]
    console.log(largestElement(arr))
    console.log(secondLargest(arr))
    console.log(secondMinimum(arr))
    console.log(checkArraySorted(arr))
    console.log(removeDuplicate(arr))
    console.log(sizeOfUniqueElement(arr))
    leftRotateArrByOne(arr)
    console.log(arr)
}

main()