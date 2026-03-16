//EXAMPLE 1 

console.log(`global execution context started here`);
// This runs first when the script starts executing

console.log(`${globalVariable}`);
// Output: undefined
// Reason: 'var globalVariable' is hoisted to the top during the creation phase
// In memory phase → globalVariable = undefined

var globalVariable = "i'm a global variable";
// Now the value is assigned during execution phase

function globalFunction(){
    console.log("inside the global function");
}
// Function declarations are fully hoisted
// JS stores the complete function in memory during creation phase


console.log(`${globalVariable}`);
// Output: i'm a global variable
// Reason: the variable has now been assigned a value

globalFunction();
// Output: inside the global function
// Reason: function was hoisted with full definition so it can be called normally


console.log("global execution context end here");
// Last line of the global code


console.log("------------------example 1 close---------------------------")

//-------------------------------------------------------------//



// Example 2

console.log("global execution context started here");

console.log(globalVariable);
// Output: undefined
// Reason: 'var' is hoisted and initialized with undefined

var globalVariable = "i'm a global variable";


globalFunction();
// ❌ TypeError: globalFunction is not a function
// Reason:
// 'var globalFunction' is hoisted but initialized with undefined
// The function body is assigned later

var globalFunction = function(){
    console.log("inside the global function");
};

console.log("global execution context end here");