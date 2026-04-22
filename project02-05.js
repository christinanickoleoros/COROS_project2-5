/*    JavaScript 7th Edition
      Chapter 2
      Project 02-05

      Application to create an online calculator
      Author: CHRISTINA OROS
      Date:   April 18, 2026

      Filename: project02-05.js
 */
 
// ============================================================
// EVENT HANDLERS SECTION
// Each button on the calculator is connected to a function
// using the onclick event handler property.
// When a button is clicked, it sends its value to runCalculator()
// ============================================================

// *** BUG 1 FIXED HERE ***
// ORIGINAL: document.getElementById("button0").click = function()
// PROBLEM:  .click is not a valid event handler property
// FIX:      Changed .click to .onclick
document.getElementById("button0").onclick = function() {
   runCalculator(0);
}

// No bug - correct as written
document.getElementById("button1").onclick = function() {
   runCalculator(1);
}

// No bug - correct as written
document.getElementById("button2").onclick = function() {
   runCalculator(2);
}

// No bug - correct as written
document.getElementById("button3").onclick = function() {
   runCalculator(3);
}

// No bug - correct as written
document.getElementById("button4").onclick = function() {
   runCalculator(4);
}

// No bug - correct as written
document.getElementById("button5").onclick = function() {
   runCalculator(5);
}

// No bug - correct as written
document.getElementById("button6").onclick = function() {
   runCalculator(6);
}

// No bug - correct as written
document.getElementById("button7").onclick = function() {
   runCalculator(7);
}

// No bug - correct as written
document.getElementById("button8").onclick = function() {
   runCalculator(8);
}

// No bug - correct as written
document.getElementById("button9").onclick = function() {
   runCalculator(9);
}

// No bug - correct as written
document.getElementById("buttonAdd").onclick = function() {
   runCalculator("+");
}

// *** BUG 2 FIXED HERE ***
// ORIGINAL: runcalculator("-")
// PROBLEM:  JavaScript is case-sensitive. runcalculator is not the same as runCalculator
// FIX:      Corrected the capitalization to runCalculator
document.getElementById("buttonMinus").onclick = function() {
   runCalculator("-");
}

// No bug - correct as written
document.getElementById("buttonMultiply").onclick = function() {
   runCalculator("*");
}

// *** BUG 3 FIXED HERE ***
// ORIGINAL: document.getElementById("buttonDivide").onclick = function {
// PROBLEM:  Missing parentheses () after the keyword function
//           Every function declaration requires () even if there are no parameters
// FIX:      Changed function { to function() {
document.getElementById("buttonDivide").onclick = function() {
   runCalculator("/");
}

// No bug - correct as written
document.getElementById("buttonDecimal").onclick = function() {
   runCalculator(".");
}

// Sends an empty string when Enter is clicked
// An empty string triggers the evaluate condition in runCalculator()
document.getElementById("buttonEnter").onclick = function() {
   runCalculator("");
}

// *** BUG 4 FIXED HERE ***
// ORIGINAL: document.getElementById("buttonClear").onclick = clearCalculator()
// PROBLEM:  Writing clearCalculator() with parentheses calls the function immediately
//           when the page loads, instead of waiting for a click
// FIX:      Removed the parentheses so the function is assigned as a handler, not called
document.getElementById("buttonClear").onclick = clearCalculator;




// ============================================================
// runCalculator() FUNCTION
// This function runs every time a calculator button is clicked
// It either adds the clicked character to the display,
// or evaluates the expression if the Enter button was clicked
// ============================================================

function runCalculator(character) {

   // Grab whatever text is currently showing in the calculator window
   let calcValue = document.getElementById("calcWindow").value;
   
   // *** BUG 5 FIXED HERE ***
   // ORIGINAL: (character) ??? calcValue += character : calcValue += " = " + evalEq(calcValue) + "\n";
   // PROBLEM:  ??? is not valid JavaScript. The ternary operator uses a single ?
   //           Ternary format is: condition ? valueIfTrue : valueIfFalse
   // FIX:      Changed ??? to ?
   // If character is not empty, add it to the display
   // If character IS empty (Enter was clicked), evaluate the equation and show the result
   (character) ? calcValue += character : calcValue += " = " + evalEq(calcValue) + "\n";
   
   // *** BUG 6 FIXED HERE ***
   // ORIGINAL: document.getElementById("calcWindow").value = calc_value;
   // PROBLEM:  The variable was declared as calcValue (camelCase) but referenced as calc_value (underscore)
   //           JavaScript is case-sensitive and underscore vs camelCase are treated as different variable names
   // FIX:      Changed calc_value to calcValue to match the declared variable name
   document.getElementById("calcWindow").value = calcValue;
}




// ============================================================
// clearCalculator() FUNCTION
// This function clears the calculator window when C is clicked
// ============================================================

function clearCalculator() {

   // *** BUG 7 FIXED HERE ***
   // ORIGINAL: document.getElementById("calcwindow").value = "";
   // PROBLEM:  The id was typed as calcwindow (all lowercase)
   //           but the actual id in the HTML is calcWindow (capital W)
   //           getElementById is case-sensitive so it couldn't find the element
   // FIX:      Changed calcwindow to calcWindow to match the HTML id exactly
   document.getElementById("calcWindow").value = "";
}




/* ===================================================================== */

// evalEq() FUNCTION
// This function evaluates a math expression stored as a text string
// It splits the string by line, grabs the last line, and uses eval() to calculate it
// Returns the result rounded to 6 decimal places
function evalEq(textStr) {
   var lines = textStr.split(/\r?\n/);
   var lastLine = lines[lines.length-1];
   var eqValue = eval(lastLine);
   return eqValue.toFixed(6);
}
