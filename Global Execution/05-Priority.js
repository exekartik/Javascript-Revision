// ---------------- JavaScript Async Priority Order ----------------


// 1️⃣ Call Stack (Highest Priority)
// All synchronous code runs first

// Example
console.log("sync code");



// 2️⃣ Microtask Queue (Second Priority)
// Runs immediately after the Call Stack becomes empty

// Examples of Microtasks
// Promise.then()
// Promise.catch()
// Promise.finally()
// queueMicrotask()
// MutationObserver (DOM)

// Example
Promise.resolve().then(()=>{
    console.log("Promise callback");
});



// 3️⃣ Task Queue / Macrotask Queue (Lowest Priority)
// Runs only after Microtask Queue is empty

// Examples of Task Queue callbacks
// setTimeout()
// setInterval()
// DOM Events (click, scroll, input)
// network callbacks
// messageChannel


setTimeout(()=>{
    console.log("setTimeout callback");
},0);

setInterval(()=>{
    console.log("setInterval callback");
},1000);



// ---------------- Event Loop Rule ----------------

// Event Loop always checks queues in this order:

// 1️⃣ Call Stack
// 2️⃣ Microtask Queue
// 3️⃣ Task Queue (Macrotask Queue)



// ---------------- Priority Order ----------------

// Highest Priority
// ↓

/*
Call Stack (synchronous code)

        ↓

Microtask Queue
(Promise.then, queueMicrotask, MutationObserver)

        ↓

Task Queue / Macrotask Queue
(setTimeout, setInterval, DOM events)

*/


// ---------------- Easy Interview Rule ----------------

// Microtasks ALWAYS run before Tasks

// Promise > setTimeout
// Promise > setInterval
// Promise > DOM events



// must use javascript visualizer 9000 