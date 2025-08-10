
// this is global scope

console.log(this) // window global

// this inside function

function x(){
    // the value depend on strict / non strict mode
    console.log(this)
}

// this keyword depend how fn is called

// with obj

let obj = {
    a :10 ,
    x : function (){
        console.log(this) //this time it is obj
    }
}

// call apply bind this all are use to function invoke

let student = {
    name : "John Doe",
    sayMyName : function(){
        console.log(this.name)
    }
}

student.sayMyName()

let student2 = {
    name : "Danger"
}

student.sayMyName.call(student2) // value of this = student2

// apply same as call the second arguemnt is array
// student.sayMyName.apply(student2, [])

// bind return a new function that call later it is creating a copy


// this inside arrow function
// it will give the lexical scope

let obj2 = {
    a : 10,
    x : () => {
        console.log(this)
    }
}


obj2.x()

const obj3 = {
    a : 10,
    x : function(){
        const y = () => {
            console.log(this)
        }
        y()
    }
}

obj3.x()