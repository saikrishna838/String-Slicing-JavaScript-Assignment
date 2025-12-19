// String Slicing




// Given two strings inputString and subString as inputs, write a JS program to get a slice of the inputString.
// Get a slice of the inputString starting from the subString to the end of the inputString
// Input
//    The first line of input contains a string InputString
//    The second line of input contains a string subString
// Output
//    The output should be the sliced string
// Explanation
// Solved
//     For example, if the given string is JavaScript and the substring is S, we must get a slice from the 4th index of JavaScript to the end of it because the S in JavaScript starts at the 4th index. As a result, the final string will be
//     Script



"use strict";

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});

process.stdin.on("end", (_) => {
  inputString = inputString.trim().split("\n").map((str) => str.trim());
  main();
});

function readLine() {
  return inputString[currentLine++];
}

/* Please do not modify anything above this line */

function main() {
  const inputString = readLine();
  const subString = readLine();
  
  const index = inputString.indexOf(subString);
  const result = inputString.slice(index);
  
  console.log(result);
  
  
  /* Write your code here */
}
