const firstObject = {
    name: "John Doe",
    sayMyName : function (){
        console.log(this.name)
    }
}

const secondObject = {
    name: "Colin Ihrig",
    sayMyName : function () {
        console.log(this.name)
    }
}

secondObject.sayMyName.call(firstObject)
// this will print "John Doe" bcause secondObject is calling sayMyName method of firstObject