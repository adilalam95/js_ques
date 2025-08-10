/**
 * function with a lexical scope form closure
 * and it has to its parent scope
 * 
 * 
 *
 */

function x(){
    var a = 10
    function y(){
        console.log(a)
    }
    y()
    // return y if we return the function it will return it with lexical scope with closure too
}
x()

/**uses of closure
 * Module design Pattern
 * Currying
 * Function like once
 * memoize
 * maintaining state in async world
 * setTimeout
 * Iterator
 */


// setTimeout + closure

function f(){
    for(let i = 1; i <=5; i++){
        setTimeout(()=> console.log(i), i * 1000)
    }

    // let has a block scope
    // and var if we declare it will take reference value
}
// f()

// with var only so we need a function to make a closure

function g(){
    for(var i = 1; i <=5; i++){
        function close(i){

            setTimeout(()=> console.log(i), i * 1000)
        }
        close(i)
    }
}
// g()

// mock

function outer(){
    var a = 10
    function inner(){
        console.log("clo",a)
    }
    // var a= 10 this will also work because of closure and with Let too
    return inner
}

function outer2(b){
    var a = 10
    function inner(){
        console.log("clo",a , b)
    }
    // var a= 10 this will also work because of closure and with Let too
    return inner
}

outer()()
outer2("hello")()

function outest(){
    var c = 10
    function outer(b){
        var a = 20
        function inner(){
            console.log(a,b ,c)
        }
        return inner
    }
    return outer
}

outest()("hello")()


function Counter(){
    var count = 0
    // function increment(){
    //     count++
    //     console.log(count)
    // }
    // return increment
    // this we can do but to add more methods we need to use this

    this.increment = function(){
        count++
        console.log(count)
    }
    this.decrement = function(){
        count--
        console.log(count)
    }
}

let c = new Counter()
c.increment()
c.increment()
c.decrement()

// counter with class or constructor function

function Counter2(){
    return {
        count: 0,
        increment: function(){
            this.count++
            console.log(this.count)
        },
        decrement: function(){
            this.count--
            console.log(this.count)
        }
    }
}

let c2 = Counter2()
c2.increment()
c2.increment()
c2.decrement()


// disadvantages
// more memory consumption , garbage collected