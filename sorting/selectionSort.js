

function selectionSort(arr){
    for (let i = 0; i < arr.length; i++) {
        let min = i
        for (let j = i + 1; j < arr.length; j++) {
            if(arr[j] < arr[min]){
                min = j
            }
        }
        let temp = arr[i]
        arr[i] = arr[min]
        arr[min] = temp
    }
    return arr
}

function bubbleSort(arr){

    for(let  i = arr.length - 1; i > 0; i--){
        for (let j = 0; j < i - 1; j++) {
            if(arr[j] > arr[j + 1]){
                let temp = arr[j + 1]
                arr[j + 1] = arr[j]
                arr[j] = temp
            }
        }
    }


    return arr
}

function insertionSort(arr){
    for(let  i = 0; i < arr.length; i++) {
        let j = i
        while (j > 0 && arr[j-1] > arr[j]){
            let temp = arr[j]
            arr[j] = arr[j-1]
            arr[j-1] = temp
            j--
        }
    }

    return arr
}

function merge(arr , low , mid , high){
    let temp = []
    let left = low
    let right = mid + 1

    while (left <= mid && right <= high){
        if(arr[left] <= arr[right]){
            temp.push(arr[left])
            left++
        }else{
            temp.push(arr[right])
            right++
        }
    }

    while(left <= mid){
        temp.push(arr[left])
        left++
    }

    while(right <= high){
        temp.push(arr[right])
        right++
    }

    console.log(temp)

    for (let i = low; i <= high; i++) {
        arr[i] = temp[i - low]
    }
}

function mergeSort(arr , low , high){

    if(low == high) return

    let mid =  Math.floor((low + high) / 2)
    mergeSort(arr , low , mid)
    mergeSort(arr , mid + 1 , high)

    merge(arr , low , mid , high)
}

function partition(arr , low , high){
    let pivot = arr[low]
    let start = low
    let end = high

    while(start < end){
        while (arr[start] <= pivot && start <= high -1) {start++}

        while (arr[end] > pivot && end >= low + 1) {end--}

        if(start < end){
            let temp = arr[start]
            arr[start] = arr[end]
            arr[end] = temp
        }
    }

    arr[low] = arr[end]
    arr[end] = pivot

    return end


}
function qs(arr , low , high){
    
    if (low < high){
        let pIndex = partition(arr , low , high)

        qs(arr , low , pIndex - 1)
        qs(arr , pIndex + 1 , high)
    }
}
function quickSort(arr){
    qs(arr , 0 , arr.length - 1)
}

function main(){
    let arr = [13,46,24,51,20, 9]
    // console.log(selectionSort(arr))
    // console.log(bubbleSort(arr))
    // console.log(insertionSort(arr))
    // mergeSort(arr , 0 , arr.length - 1)
    quickSort(arr)
    console.log(arr)
}

main()