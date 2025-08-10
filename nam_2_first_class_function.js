// function statement aka function declaration
function myFunc() {
    console.log("First")
    console.log("Second")
    console.log("First")
}

// function expression we can assign a function to a variable
// difference between function statement and function expression is function statement is hoisted
const myFunc1 = function () {
    console.log("First")
    console.log("Second")
    console.log("First")
}

// Anonymous function a function without name is anonymous function ,we can use it as a values or callback arguments
// function () {
//     console.log("First")
//     console.log("Second")
//     console.log("First")
// }

// Named Function expression 

let c = function xyz() {
    console.log(xyz) // we can call it here , but not outside
    console.log("First")
    console.log("Second")
    console.log("First")
}


// Difference between parameters and arguments

// Parameters are variables declared inside the function definition
// Arguments are values passed to the function when it is called


// First class function
// passing a function inside a function is called first class function
// the ability to use fn as value or argument

function myFunc1(fn) {
    
}
function myFunc2(myFunc1) {

    console.log("First")
    fn()
    console.log("Second")
    fn()
}

// Arrow function

const myFunc3 = () => {
    console.log("First")
    console.log("Second")
    console.log("First")
}