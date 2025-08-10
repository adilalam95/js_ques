/*
Purpose: This code finds all possible sums that can be created by taking different 
subsets of numbers from an input array.

How it works:
- For each element in the array, we have two choices:
  1. Include it in the sum
  2. Exclude it from the sum
- The code uses recursion to explore all possible combinations of these choices.

Example walkthrough with [2,3]:
Initial call: findSubset(0, 0, [2,3], [])
Recursion tree:
    index=0, sum=0
    ├── Include 2: index=1, sum=2
    │   ├── Include 3: index=2, sum=5
    │   └── Exclude 3: index=2, sum=2
    └── Exclude 2: index=1, sum=0
        ├── Include 3: index=2, sum=3
        └── Exclude 3: index=2, sum=0

Final output: [0, 2, 3, 5]
- 0: empty subset
- 2: subset [2]
- 3: subset [3]
- 5: subset [2,3]

Time Complexity: O(2^n), where n is the length of the input array
- This is because for each element, we make two recursive calls
- The sorting at the end takes O(k log k) where k is the number of subset sums (k ≤ 2^n)

Space Complexity: O(2^n) to store all possible subset sums
*/

// Main function that takes an array and returns all possible subset sums
function subsetSums(arr ){
    // Array to store all possible subset sums
    let subSetSum = []
    // Call recursive helper function starting with index 0 and initial sum 0
    findSubset(0,0,arr,subSetSum)
    // Sort the results in ascending order
    subSetSum.sort((a,b)=>a-b)
    // Return the final array of subset sums
    return subSetSum
}

// Recursive helper function to find all subset sums
// Parameters:
// - index: current position in the array
// - sum: current running sum
// - arr: original input array
// - subSetSum: array to store all subset sums
function findSubset(index, sum ,arr,subSetSum){
    // Base case: when we've processed all elements
    if(index == arr.length){
        // Add the current sum to our results
        subSetSum.push(sum)
        return
    }
    // Recursive case 1: Include current element
    // Add current element to sum and move to next index
    findSubset(index+1,sum+arr[index],arr,subSetSum)
    // Recursive case 2: Exclude current element
    // Skip current element and move to next index
    findSubset(index+1,sum,arr,subSetSum)
}

console.log(subsetSums([2,3]))