function recurssiveFibunaci(n){
    if(n <= 1){
        return n
    }
    return recurssiveFibunaci(n-1) + recurssiveFibunaci(n-2)
}


// memoization
function memoizationFibunaci(n){
   let memo = {}

   function fib(n){
    if(n <= 1){
        return n
    }
    if(memo[n]){
        return memo[n]
    }
    memo[n] = fib(n-1) + fib(n-2)
    return memo[n]
   }
   return fib(n)
}

// tabulation
function tabulationFibunaci(n){
    let dp = new Array(n+1).fill(0)
    dp[1] = 1
    for(let i = 2 ; i <= n ; i++){
        dp[i] = dp[i-1] + dp[i-2]
    }
    return dp[n]
}

// space optimization
function spaceOptimizationFibunaci(n){
    if(n <= 1){
        return n
    }
    let prev2 = 0
    let prev1 = 1
    for(let i = 2 ; i <= n ; i++){
        let curr = prev1 + prev2
        prev2 = prev1
        prev1 = curr
    }
    return prev1
}

// climb stairs is one of the problem of fibunaci series
function climbStairs(n){
    if(n <= 2){
        return n
    }
    let prev2 = 1
    let prev1 = 2
    for(let i = 3 ; i <= n ; i++){
        let curr = prev1 + prev2
        prev2 = prev1
        prev1 = curr
    }
    return prev1
}

console.log(memoizationFibunaci(5))
console.log(tabulationFibunaci(5))
console.log(spaceOptimizationFibunaci(5))
console.log(climbStairs(5))