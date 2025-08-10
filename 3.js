varaible = 10


(()=>{
    foo =100
    console.log(varaible)
    var foo = 100
    varaible = 20
    console.log(varaible)

})() // IIFE

console.log(foo) // this will throw error because it is in global scope , the memory phase is over after IIFE
console.log(varaible)