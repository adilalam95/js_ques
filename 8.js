const obj = {
    height :30
}

console.log(obj.height)

delete obj.height

console.log(obj.height)

// output: 30
// output: undefined

/**
 * But if we create with Object Create it will create into prottotype
 */

const obj1 = Object.create({
    height :30
})