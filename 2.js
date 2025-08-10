var varaible = 10


(()=>{
console.log(varaible)
varaible = 20


console.log(varaible)
})() // IIFE


console.log(varaible)
varaible = 30


/** output
 * first 10
 * second 20
 * third 20
 * 
 */