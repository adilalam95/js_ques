/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
// brute
function printAll(arr, i , ans , target , result){
    if(i === arr.length){
        console.log(ans)
        if(target === 0 ){
            console.log( "target",ans)
            result.add(JSON.stringify([...ans]))
            console.log(result)
            // return result
        }
        return result
    }
    if(arr[i] <= target){
    ans.push(arr[i])
    let pick = printAll(arr , i + 1  , ans , target - arr[i] , result)
    ans.pop()
        
    }
    let notpick = printAll(arr , i + 1 , ans , target , result)
    return result
}

let arr = [2, 5, 2,1, 2]
console.log(arr.sort())

let out  = printAll(arr.sort(), 0 , [] , 5 , new Set())
console.log(Array.from(out).map(el => JSON.parse(el)))


let findCombinations = function(index, candidates, target, ans, ds) {
    if (target === 0) {
        ans.push([...ds]);
        return;
    }

    for (let i = index; i < candidates.length; i++) {
        if (i > index && candidates[i] === candidates[i - 1]) continue; // Skip duplicates
        if (candidates[i] > target) break;

        ds.push(candidates[i]);
        findCombinations(i + 1, candidates, target - candidates[i], ans, ds);
        ds.pop();
    }
};

var combinationSum2 = function(candidates, target) {
    let ans = [];
    candidates.sort((a, b) => a - b); // Sort to handle duplicates properly
    findCombinations(0, candidates, target, ans, []);
    return ans;
};

console.log(combinationSum2([10,1,2,7,6,1,5], 8));
