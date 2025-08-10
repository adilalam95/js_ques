// generate all subsets of an array

function findSubsets(index,arr,ans,ds){
    ans.push([...ds])
    for(let i = index; i < arr.length; i++){
        if(i != index && arr[i] == arr[i-1]) continue
        ds.push(arr[i])
        findSubsets(i+1,arr,ans,ds)
        ds.pop()
    }
}

function subSetsWithDup(arr){
    let ans = []
    let ds = []
    arr.sort((a,b)=>a-b)
    findSubsets(0,arr,ans,ds)
    return ans
}

console.log(subSetsWithDup([1,2,2,2,3,3,5]))