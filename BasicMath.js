function checkPrimeNumber(n){
    let count = 0

    for (let i = 1; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            count += 1
            if(n / i !== i){
                count += 1
            }
        }
    }

    return count === 2
}

console.log(checkPrimeNumber(2)) // true
console.log(checkPrimeNumber(3)) // true
console.log(checkPrimeNumber(4)) // false`

function findGcd(n1 , n2){
    let gcd = 1
    let min = Math.min(n1 , n2)
    for (let i = 1; i <= min; i++) {
        if(n1 % i === 0 && n2 % i === 0){
            gcd = i
        }
    }
    return gcd
}

// better approach
 function findGcd2(n1 , n2){
    let gcd = 1
    let min = Math.min(n1 , n2)
    for (let i = min; i > 0; i--) {
        if(n1 % i === 0 && n2 % i === 0){
            gcd = i
            break
        }
    }
    return gcd
 }

//  euclidean algorithm

function findGcd3(n1 , n2){

    while ( n1 > 0 && n2 > 0) {
        if(n1 > n2){
            n1 = n1 % n2
        }else{
            n2 = n2 % n1
        }
    }

    if (n1 === 0) return n2
    return n1

}
  
