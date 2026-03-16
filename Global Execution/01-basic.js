// Example 1 : var works normally after declaration
var num = 10;
console.log(`here is your number ${num}`); 
// Output: 10
// Reason: variable is declared and assigned before use



// Example 2 : var hoisting
console.log(`here is your number ${numb}`); 
var numb = 20;
// Output: undefined
// Reason: 'var' is hoisted to the top and initialized with undefined
// Memory phase: numb = undefined
// Execution phase: value 20 assigned later



// Example 3 : let after declaration
let num1 = 10;
console.log(`here is your number ${num1}`);
// Output: 10
// Reason: variable declared and assigned before use



// Example 4 : let before declaration
// console.log(`here is your number ${num2}`);
let num2 = 20;
// Output: ReferenceError
// Reason: 'let' is hoisted but stays in Temporal Dead Zone (TDZ)
// until the declaration line is executed

// var → Hoisted + initialized with undefined
// let → Hoisted but locked in TDZ until declaration



//----------------------------------------------------------------------------//


// Example 5


x = 30;
console.log(`here is value of x is ${x}`); 
// Output: 30
// Reason: 'var x' is hoisted to the top during the creation phase.
// So variable 'x' already exists in memory before this line runs.
// This line only assigns the value 30 to that hoisted variable.

var x = 10;
// This is the actual declaration in code,
// but JavaScript already created 'x' in memory during hoisting.

console.log(`here is value of x is ${x}`);
// Output: 10
// Reason: now the value of x is reassigned to 10.


// How JavaScript internally sees it after hoisting:

// var x;          // declaration hoisted to top
// x = 30;
// console.log(x); // 30
// x = 10;
// console.log(x); // 10



//----------------------------------------------------------------------------//