// -------------------------    Question 2 -----------------------//

console.log("---------------taking a question 2-------------- ")
// synchronous code → runs immediately

console.log("started here")
// pushed to Call Stack → executed immediately


setTimeout(()=>{
    console.log("A from setTimeout")
},0)
// setTimeout is handled by the browser Web API
// timer starts (0ms)
// after timer finishes → callback moves to Task Queue (Macrotask Queue)
// it will run only when Call Stack becomes empty
// and AFTER Microtask Queue is finished


Promise.resolve().then(()=>{
    console.log("B from Promise")
})
// Promise.then() callback goes to Microtask Queue
// Microtask Queue has HIGHER priority than Task Queue
// so this will execute before setTimeout callbacks


setTimeout(()=>{
    console.log("C from setTimeout")
},0)
// another setTimeout → goes to Web API → then Task Queue


console.log("ended here")
// synchronous code → runs immediately

console.log("bye bye")
// synchronous code → runs immediately



// ---------------- Execution Flow ----------------

// 1️⃣ Global Execution Context starts
// synchronous code goes to Call Stack

// console.log("started here")

// 2️⃣ setTimeout encountered
// callback registered in Web API timer

// 3️⃣ Promise encountered
// callback goes to Microtask Queue

// 4️⃣ second setTimeout encountered
// callback registered in Web API timer

// 5️⃣ remaining synchronous code runs
// "ended here"
// "bye bye"


// ---------------- Event Loop Behavior ----------------

// Event Loop rule:
// When Call Stack becomes empty → run Microtask Queue first
// After Microtask Queue is empty → run Task Queue


// Microtask Queue:
// B from Promise

// Task Queue:
// A from setTimeout
// C from setTimeout



// ---------------- Final Output ----------------

/*

---------------taking a question 2--------------
started here
ended here
bye bye
B from Promise
A from setTimeout
C from setTimeout

*/



// ---------------- Easy Revision Rule ----------------

// Promise.then() → Microtask Queue (runs first)
// setTimeout() → Task Queue (runs after microtasks)