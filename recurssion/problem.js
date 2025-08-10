function printAllSubsequence(index , arr , ans , sum , desiredSum){
    if (index == arr.length) {
        // console.log(ans) print all sequence
        // console.log("sum",ans.reduce((a,b) => a + b , 0))
        // console.log("sum",sum) print sum of the sequence
        if(sum === desiredSum){
            // print the sequence whose sum is equal to desiredSum
            console.log(ans)
        }
        return
    }
    // pick
    ans.push(arr[index])
    sum += arr[index]
    printAllSubsequence(index + 1 , arr , ans , sum , desiredSum)
    // not pick
    ans.pop()
    sum -= arr[index]
    printAllSubsequence(index + 1 , arr , ans , sum , desiredSum)
}

function printOneSubsequence(index , arr , ans , sum , desiredSum){
    if( index === arr.length) {
        if(sum === desiredSum){
            console.log(ans)
            return true
        }
        return false
    }

    ans.push(arr[index])
    sum += arr[index]
    if(printOneSubsequence(index + 1 , arr , ans , sum , desiredSum)) return true
    ans.pop()
    sum -= arr[index]
    if(printOneSubsequence(index + 1 , arr , ans , sum , desiredSum)) return true

    return false
}

function printTheSumOfSubsequence(index , arr , sum , desiredSum){
    if ( index === arr.length) {
        if(sum === desiredSum) return 1

        return 0
    }

    sum += arr[index]
    let l = printTheSumOfSubsequence(index + 1 , arr , sum , desiredSum)
    sum -= arr[index]
    let r = printTheSumOfSubsequence(index + 1 , arr , sum , desiredSum)

    return l + r
}


function main(){
    let arr = [3,1,2]
    let ans = []
    let desiredSum = 3
    printAllSubsequence(0 , arr , ans , 0 , desiredSum)

    printOneSubsequence(0 , arr , ans , 0 , desiredSum)

    console.log( "sum",printTheSumOfSubsequence(0 , arr , 0 , desiredSum))
}

main()