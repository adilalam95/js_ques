// what is a callback ?
// a callback is a function that is passed as an argument to another function

setTimeout(function () {
    console.log("timer")
}, 5000)

function x(y){
    console.log("x")
    y()
}

x(function(){
    console.log("y")
})