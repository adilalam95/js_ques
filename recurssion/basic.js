// function to print name 5 time
/*
Problem: Print a name N times using recursion

Example: N = 5
Output:
5 Adil
4 Adil
3 Adil
2 Adil
1 Adil

Approach 1 (Linear Recursion):
- Take i starting from N down to 1
- Print name at each step
- Recursively call with i-1 until i < 1

Approach 2 (Backtracking):
- Take i starting from 1 up to N
- First make recursive calls to reach N
- Print while coming back (backtracking)

Time Complexity: O(N)
Space Complexity: O(N) due to recursion stack
*/

/*
Problem: Find sum of first N natural numbers

Example: N = 5
Sum = 1 + 2 + 3 + 4 + 5 = 15

Approach 1 (Functional):
- Base case: if n=1 return 1
- Recursively return n + sum(n-1)

Approach 2 (Parameterized):
- Pass sum as parameter
- Add current number to sum at each step
- Print final sum at base case

Time Complexity: O(N)
Space Complexity: O(N)
*/

/*
Problem: Find factorial of N

Example: N = 5
Factorial = 5 * 4 * 3 * 2 * 1 = 120

Approach:
- Base case: if n=1 return 1
- Recursively return n * factorial(n-1)

Time Complexity: O(N)
Space Complexity: O(N)
*/

/*
Problem: Reverse an array using recursion

Example: [1,2,3,4,5]
Output: [5,4,3,2,1]

Approach:
- Swap elements from start and end
- Recursively process remaining elements
- Base case: when i crosses middle of array

Time Complexity: O(N/2)
Space Complexity: O(N/2)
*/

function printName(i, N) {
    // Approach: Linear recursion - Print from N down to 1
    // Example: For N=3
    // Step 1: i=3 -> prints "3 Adil"
    // Step 2: i=2 -> prints "2 Adil"
    // Step 3: i=1 -> prints "1 Adil"
    // Step 4: i=0 -> returns (base case)
    if(i < 1) {
        return
    }
    console.log(i, "Adil")
    printName(i - 1, N)
}

function backtrack(i, N) {
    // Approach: Backtracking - First reach N, then print while coming back
    // Example: For N=3
    // Forward: i=1->2->3->4(return)
    // Backward prints: "3 Adil", "2 Adil", "1 Adil"
    if (i > N) {
        return
    }
    backtrack(i + 1, N)
    console.log(i, "Adil")
}

function sumUpto(n) {
    // Approach: Functional recursion to sum numbers from 1 to n
    // Example: n=3
    // Step 1: 3 + sumUpto(2)
    // Step 2: 3 + (2 + sumUpto(1))
    // Step 3: 3 + (2 + 1) = 6
    if (n === 1) {
        return 1
    }
    return n + sumUpto(n - 1)
}

function parameterSum(i, sum) {
    // Approach: Parameterized recursion with sum accumulator
    // Example: N=3, initial sum=0
    // Step 1: i=3, sum=0 -> calls(2, 3)
    // Step 2: i=2, sum=3 -> calls(1, 5)
    // Step 3: i=1, sum=5 -> calls(0, 6)
    // Step 4: i=0, prints 6
    if(i < 1) {
        console.log(sum)
        return
    }
    parameterSum(i - 1, sum + i)
}

function factorial(n) {
    // Approach: Multiply n with factorial of (n-1)
    // Example: n=3
    // Step 1: 3 * factorial(2)
    // Step 2: 3 * (2 * factorial(1))
    // Step 3: 3 * (2 * 1) = 6
    if (n === 1) {
        return 1
    }
    return n * factorial(n - 1)
}

function reverseArray(i, arr) {
    // Approach: Swap elements from start and end until middle
    // Example: arr=[1,2,3,4,5], i=0
    // Step 1: swap(0,4) -> [5,2,3,4,1]
    // Step 2: swap(1,3) -> [5,4,3,2,1]
    // Step 3: i=2 >= (5-1)/2, return
    if (i >= (arr.length -1) / 2) {
        return
    }
    let l = i
    let r = arr.length -1 - i
    let temp = arr[l]
    arr[l] = arr[r]
    arr[r] = temp
    reverseArray(i + 1, arr)
}

function reverseArray2(l, r, arr) {
    // Approach: Two-pointer recursion to swap elements
    // Example: arr=[1,2,3,4,5], l=0, r=4
    // Step 1: swap(0,4) -> [5,2,3,4,1]
    // Step 2: swap(1,3) -> [5,4,3,2,1]
    // Step 3: l=2, r=2, return
    if (l >= r) {
        return
    }
    let temp = arr[l]
    arr[l] = arr[r]
    arr[r] = temp
    reverseArray2(l + 1, r - 1, arr)
}

function recursivePalindrome(i, str) {
    // Approach: Compare characters from start and end
    // Example: str="madam", i=0
    // Step 1: check m==m, continue
    // Step 2: check a==a, continue
    // Step 3: check d==d, return true
    if (i >= str.length / 2) {
        return true
    }
    if(str[i] !== str[str.length - 1 - i]) {
        return false
    }
    return recursivePalindrome(i + 1, str)
}

function main(){
    let N = 3
    // printName(N, N)
    // backtrack(1 , N)
    // console.log(sumUpto(N))
    // parameterSum(N , 0)
    // console.log(factorial(N))

    // let arr = [1,2,3,4,5]

    // let str = "tat"
    // let strArr = str.split("")
    // reverseArray(0 , strArr)
    // let reverStr = strArr.join("")
    // console.log(str === reverStr)
    // reverseArray2(0 , arr.length -1 , arr)
    // console.log(arr)

    let str = "madama"
    console.log(recursivePalindrome(0 , str))
}

// main()