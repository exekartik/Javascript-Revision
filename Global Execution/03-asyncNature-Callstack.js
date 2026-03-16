// Task Queue Notes with setTimeout Example

console.log("start of script");
// Runs immediately
// Added to the Call Stack → executed → removed

setTimeout(() => {
    console.log("from task queue");
}, 0);
// setTimeout is handled by the browser Web API
// The callback function is sent to the Web API environment
// Timer starts (0ms)

// JavaScript does NOT wait here
// JS continues executing the next lines because it is non-blocking

console.log("end of script");
// Runs immediately after the first log
// Call Stack executes synchronous code first



// ---- What happens internally ----

// 1️⃣ Global Execution Context is created
// All global code starts executing in the Call Stack

// 2️⃣ console.log("start of script")
// Goes into Call Stack → prints → removed

// 3️⃣ setTimeout encountered
// Callback is registered in Web API
// Timer starts

// 4️⃣ console.log("end of script")
// Executes immediately because JS does not wait

// 5️⃣ Timer finishes in Web API
// Callback moves to Task Queue (Macrotask Queue)

// 6️⃣ Event Loop checks the Call Stack
// If Call Stack is empty → push callback from Task Queue to Call Stack

// 7️⃣ Callback runs
// console.log("from task queue")



// ---- Final Output ----

// start of script
// end of script
// from task queue



// ---- Easy Rule to Remember ----

// setTimeout → Web API → Task Queue → Event Loop → Call Stack


//---------------------------lets take a question --------------
console.log("---------------taking a question-------------- ")


console.log("started here ")

setTimeout(()=>{
    console.log(`A`)
},0)

setTimeout(()=>{
    console.log(`B`)
},0)

setTimeout(()=>{
    console.log(`C`)
},2*1000)


console.log(`ended here`)
console.log(`bye bye`);



console.log(" ")