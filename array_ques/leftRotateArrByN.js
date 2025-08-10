function leftRotateArrByN(arr , n){
   n = n % arr.length

   let temp = []
   for (let i = 0; i < n; i++) {
       temp.push(arr[i])
   }

   for (let i = n; i < arr.length; i++) {
       arr[i - n] = arr[i]
   }

   for (let i = arr.length - n; i < arr.length; i++) {
       arr[i] = temp[i - (arr.length - n)]
   }
}

function reverseArray(arr , start , end){
   while(start < end){
       let temp = arr[start]
       arr[start] = arr[end]
       arr[end] = temp
       start++
       end--
   }
}

function optimalLeftRotateArrByN(arr , n){
    n = n % arr.length
    reverseArray(arr , 0 , n - 1)
    reverseArray(arr , n , arr.length - 1)
    reverseArray(arr , 0 , arr.length - 1)
    
}

function optimalRightRotateArrByN(nums, k) {
    k = k % nums.length
   let  n = nums.length
   reverseArray(nums , n -k , n-1 )
   reverseArray(nums , 0 , n -1 -k )
   reverseArray(nums , 0 , n-1)
};

let arr = [1,2,3,4,5]
leftRotateArrByN(arr , 3)
// console.log(arr)
// optimalLeftRotateArrByN(arr , 6)
// optimalRightRotateArrByN(arr , 3)
console.log(arr)