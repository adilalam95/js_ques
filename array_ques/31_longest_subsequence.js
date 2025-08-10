function longestSubSequence(arr){
    let counter = 1
    let sorted = arr.sort((a,b) => a - b)
    let max = 0 
    let lastSmall = sorted[0]
    for (let i = 1; i < sorted.length; i++) {
        if(sorted[i] - 1 === lastSmall){
            counter++
            lastSmall = sorted[i]
        }else if(sorted[i] !== lastSmall){
            counter = 1
            lastSmall = sorted[i]
        }
        max = Math.max(max , counter)
    }
    return max
}


console.log(longestSubSequence([5, 8, 3, 2, 1, 4]))