myFunc()

var myFunc = function () {
    // this will create a variable in memore phase
    console.log("First")
}

myFunc()


function myFunc() {
    //  but this will also create a varaible with same name but the function
    console.log("Second")
}

myFunc()

/* 
so output is
Second
First
First


*/