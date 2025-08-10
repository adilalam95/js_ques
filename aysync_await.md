Async JavaScript Practice Questions and Answers
Below are 12 async JavaScript questions designed to test understanding of the event loop, setTimeout, Promises, async/await, and queueMicrotask. Each question includes the code, correct output order, your predicted answer (where provided), correctness, and key concepts for revision.

Question 1 (Basic: setTimeout)
Code:
function test() {
  console.log("A");
  setTimeout(() => console.log("B"), 0);
  console.log("C");
}
test();

Your Prediction: A C BCorrect?: Yes ✅Correct Output: A C BKey Concepts:

Synchronous code (A, C) runs first.
setTimeout schedules a macrotask (B), executed after synchronous code.
Even with 0ms delay, setTimeout waits for the call stack to clear.


Question 2 (Promises Introduction)
Code:
function test() {
  console.log("A");
  Promise.resolve().then(() => console.log("B"));
  console.log("C");
}
test();

Your Prediction: A C BCorrect?: Yes ✅Correct Output: A C BKey Concepts:

Synchronous code (A, C) runs first.
Promises schedule microtasks (B), executed after synchronous code but before macrotasks.
Microtask queue has higher priority than macrotask queue.


Question 3 (Mixing setTimeout and Promises)
Code:
function test() {
  console.log("A");
  setTimeout(() => console.log("B"), 0);
  Promise.resolve().then(() => console.log("C"));
  console.log("D");
}
test();

Your Prediction: A D C BCorrect?: Yes ✅Correct Output: A D C BKey Concepts:

Synchronous: A, D.
Microtask: C (Promise).
Macrotask: B (setTimeout).
Microtasks run before macrotasks after synchronous code.


Question 4 (Async/Await)
Code:
async function test() {
  console.log("A");
  await Promise.resolve();
  console.log("B");
  setTimeout(() => console.log("C"), 0);
  console.log("D");
}
test();
console.log("E");

Your Prediction: A B C D ECorrect?: No ❌Correct Output: A E B D CKey Concepts:

Synchronous: A (in test), E (outside).
await pauses the async function, queuing its continuation (B, D, C) as a microtask.
Microtasks: B, D (continuation of test).
Macrotask: C (setTimeout).
External synchronous code (E) runs before the async continuation.


Question 5 (Nested Promises and setTimeout)
Code:
function test() {
  console.log("A");
  setTimeout(() => console.log("B"), 0);
  Promise.resolve()
    .then(() => {
      console.log("C");
      return Promise.resolve();
    })
    .then(() => console.log("D"));
  console.log("E");
}
test();

Your Prediction: A E C D BCorrect?: Yes ✅Correct Output: A E C D BKey Concepts:

Synchronous: A, E.
Microtasks: C (first .then), D (second .then).
Macrotask: B (setTimeout).
Chained .then calls execute sequentially in the microtask queue.


Question 6 (Complex Async with Loops)
Code:
async function test() {
  console.log("A");
  for (let i = 0; i < 2; i++) {
    await Promise.resolve().then(() => console.log(`B${i}`));
    setTimeout(() => console.log(`C${i}`), 0);
  }
  console.log("D");
}
test();
console.log("E");

Your Prediction: A B0 C0 B1 C1 D ECorrect?: No ❌Correct Output: A E B0 B1 D C0 C1Key Concepts:

Synchronous: A, E.
await in a loop pauses each iteration, queuing continuations as microtasks.
Microtasks: B0, B1, D (loop and function continuation).
Macrotasks: C0, C1 (setTimeout from each iteration).
External synchronous code (E) runs before async continuation.


Question 7 (Multiple Async Functions)
Code:
async function async1() {
  console.log("A");
  await Promise.resolve();
  console.log("B");
}
async function async2() {
  console.log("C");
  setTimeout(() => console.log("D"), 0);
  await Promise.resolve();
  console.log("E");
}
function test() {
  console.log("F");
  async1();
  async2();
  Promise.resolve().then(() => console.log("G"));
  console.log("H");
}
test();

Your Prediction: F A C H B E G DCorrect?: Yes ✅Correct Output: F A C H B E G DKey Concepts:

Synchronous: F, A (async1), C (async2), H.
Microtasks: B (async1 continuation), E (async2 continuation), G (Promise).
Macrotask: D (setTimeout).
Async functions run synchronously until await, then queue continuations as microtasks.


Question 8 (Microtasks, Macrotasks, and Recursion)
Code:
function test() {
  console.log("A");
  setTimeout(() => {
    console.log("B");
    Promise.resolve().then(() => console.log("C"));
  }, 0);
  Promise.resolve()
    .then(() => {
      console.log("D");
      setTimeout(() => console.log("E"), 0);
      return Promise.resolve();
    })
    .then(() => console.log("F"));
  console.log("G");
  queueMicrotask(() => console.log("H"));
}
test();

Your Prediction: A D F G (incomplete)Correct?: No ❌Correct Output: A G D F H B C EKey Concepts:

Synchronous: A, G.
Microtasks: D (first .then), F (second .then), H (queueMicrotask).
Macrotasks: B (setTimeout), C (Promise inside setTimeout), E (second setTimeout).
queueMicrotask behaves like a Promise microtask.
Macrotasks can queue microtasks (e.g., C).


Question 9 (Intermediate: Promises and setTimeout)
Code:
function test() {
  console.log("A");
  setTimeout(() => console.log("B"), 100);
  Promise.resolve().then(() => {
    console.log("C");
    setTimeout(() => console.log("D"), 0);
  });
  console.log("E");
}
test();

Your Prediction: A C E D BCorrect?: No ❌Correct Output: A E C D BKey Concepts:

Synchronous: A, E.
Microtask: C (Promise, queues D as a macrotask).
Macrotasks: D (setTimeout, 0ms), B (setTimeout, 100ms).
Synchronous code completes before microtasks; macrotasks respect delay order.


Question 10 (Intermediate: Async/Await with Promises)
Code:
async function test() {
  console.log("A");
  await new Promise(resolve => setTimeout(resolve, 0));
  console.log("B");
  Promise.resolve().then(() => console.log("C"));
  console.log("D");
}
test();
console.log("E");

Your Prediction: A B D E CCorrect?: No ❌Correct Output: A E B D CKey Concepts:

Synchronous: A, E.
await with setTimeout-based Promise pauses async function, queuing continuation (B, D, C) after a macrotask.
Microtasks: B, D (continuation), C (Promise).
External synchronous code (E) runs before async continuation.


Question 11 (Advanced: Nested Async and Microtasks)
Code:
async function async1() {
  console.log("A");
  await Promise.resolve().then(() => console.log("B"));
  console.log("C");
}
function test() {
  console.log("D");
  async1();
  Promise.resolve().then(() => {
    console.log("E");
    queueMicrotask(() => console.log("F"));
  });
  setTimeout(() => console.log("G"), 0);
  console.log("H");
}
test();

Your Prediction: D A H B C E F GCorrect?: Yes ✅Correct Output: D A H B C E F GKey Concepts:

Synchronous: D, A, H.
Microtasks: B (Promise in async1), C (async1 continuation), E (Promise in test), F (queueMicrotask).
Macrotask: G (setTimeout).
await with a Promise containing .then schedules both the .then and continuation as microtasks.


Question 12 (Expert: Complex Event Loop with Loops)
Code:
async function loopAsync() {
  for (let i = 0; i < 2; i++) {
    console.log(`A${i}`);
    await Promise.resolve().then(() => console.log(`B${i}`));
    setTimeout(() => console.log(`C${i}`), 0);
    queueMicrotask(() => console.log(`D${i}`));
  }
  console.log("E");
}
function test() {
  console.log("F");
  loopAsync();
  Promise.resolve().then(() => console.log("G"));
  setTimeout(() => {
    console.log("H");
    Promise.resolve().then(() => console.log("I"));
  }, 0);
  console.log("J");
}
test();

Your Prediction: F A0 J B0 D0 G A1 B1 D1 C0 H I C1Correct?: No ❌Correct Output: F A0 J B0 D0 A1 B1 D1 E G H I C0 C1Key Concepts:

Synchronous: F, A0, J.
Microtasks: B0, D0 (first loop iteration), A1, B1, D1, E (second iteration and loop end), G (Promise in test).
Macrotasks: H, I (setTimeout in test), C0, C1 (setTimeout in loop).
await in a loop queues each iteration’s continuation as microtasks.
Macrotasks execute in queue order: test’s setTimeout (H, I) before loop’s (C0, C1).


Summary

Correct: Questions 1, 2, 3, 5, 7, 11 (6/12)
Incorrect: Questions 4, 6, 8, 9, 10, 12 (6/12)
Key Revision Tips:
Event Loop: Synchronous → Microtasks (Promises, queueMicrotask, async continuations) → Macrotasks (setTimeout).
Async/Await: Pauses async function, queues continuation as a microtask; external synchronous code runs first.
setTimeout in Promises: Introduces macrotask delays, affecting async continuation (e.g., Questions 10, 12).
Loops with Await: Each iteration queues microtasks, interleaving with other microtasks (e.g., Question 12).
Run code in a JavaScript environment (browser console or Node.js) to verify outputs.
Practice tracing synchronous, microtask, and macrotask queues for complex scenarios.



For further practice, retry incorrect questions, request more questions, or ask for a visual event loop diagram.
