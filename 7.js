const name = {
    first: "John",
    sayMyName: function () {
        console.log(this.first)
    }
}

setTimeout(name.sayMyName, 3 * 1000)

// output: undefined

/**
 * because setTimeout is a callback function
 * it is called in global scope
 * so it will print undefined
 * But if we use arrow function then it will print the name
 * because arrow function scope is always global
 * And if we Bind the function then it will print the name
 *
 */

setTimeout(name.sayMyName.bind(name), 3 * 1000)