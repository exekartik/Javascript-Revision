// -------------------- Starvation Example (Simple Promise) --------------------

console.log("start");

setTimeout(() => {
    console.log("setTimeout executed");
}, 0);
// This callback goes to Task Queue
// It should run after synchronous code and microtasks


Promise.resolve().then(function repeat() {
    console.log("promise running");

    // Creating another microtask again
    Promise.resolve().then(repeat);
});
// Promise.then() callbacks go to Microtask Queue
// Each time this runs, it creates another Promise microtask
// So Microtask Queue never becomes empty


console.log("end");


// -------------------- What Happens --------------------

// Step 1:
// "start" prints

// Step 2:
// setTimeout registered in Web API

// Step 3:
// Promise callback added to Microtask Queue

// Step 4:
// "end" prints


// Now Call Stack becomes empty

// Event Loop rule:
// Microtask Queue runs BEFORE Task Queue

// So Promise callback runs first


// But inside the Promise callback,
// we again create another Promise microtask

// So Microtask Queue never becomes empty

// Because it keeps adding more microtasks


// As a result:
// Event Loop never gets chance to execute Task Queue


// So this may never run:
setTimeout(() => {
    console.log("setTimeout executed");
}, 0);


// -------------------- Output --------------------

/*

start
end
promise running
promise running
promise running
promise running
...

*/

// "setTimeout executed" may never appear


// -------------------- Why this is Starvation --------------------

// Because:
// Microtask Queue keeps executing forever
// Task Queue callbacks do not get a chance to run


// So Task Queue is "starved"


// -------------------- One Line Revision --------------------

// Starvation = lower priority tasks (Task Queue)
// do not execute because higher priority tasks (Microtasks)
// keep running continuously