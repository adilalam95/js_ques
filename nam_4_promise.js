// A promise is an object representing the eventually completion of an asynchronous operation 

// const pr = new Promise((resolve, reject) => {
//     resolve("Promise Resolved")
//     reject("Promise Rejected")
// }
// )


const p1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise  1 Resolved")
    }, 3000)
})
const p2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise  2 Resolved")
    }, 2000)
})
const p3 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise 3 Resolved")
    }, 1000)
})
Promise.all([p1 , p2 , p3]).then((values) => console.log("all",values)) // will wait for all promise to finish
// if one of the promise reject then it will reject
// as soon as one of the promise reject it will throw that error
// failed fast

Promise.allSettled([p1 , p2 , p3]).then((values) => console.log( "allSettled",values))
// it will give error also and settled too

Promise.race([p1 , p2 , p3]).then((values) => console.log("race",values))
// it will give the first settled promise
// wether it is resolved or rejected

Promise.any([p1 , p2 , p3]).then((values) => console.log("any",values))
// wait for first promise to resolve
// if all are rejected then it will throw aggregate error all error []


// async await

// async fn always return a promise wether we return a promise or not, it will wrap it in a promise
// async await use to handle promise
// await can only be used inside an async fn

async function handle() {
    console.time("start")
    console.log("start")
    const pr1 = await p1
    console.log(pr1)

    const pr2 = await p2
    console.log(pr2)
    console.log("end")
    console.timeEnd("start")
}

handle()