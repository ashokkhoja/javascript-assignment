// Section 1:

// Q=1

// console.log("Start");
// // console.log(studentName);  ReferenceError
// console.log("End");

// Q=2

// An error in JavaScript is a problem in the program that prevents it from executing correctly.

// Learning to find and fix errors is important because:
// - It helps programmers identify mistakes.
// - It prevents programs from crashing.
// - It improves code quality.
// - It saves time during debugging.
// - It helps programmers write reliable applications.

// Q=3

// console.log("Application started");
// console.log(score);
// console.log("Application ended");

// Application started
// ReferenceError: score is not defined
// console.log("Application started");

// let score = 100;
// console.log(score);

// console.log("Application ended");

// Q=4

// wrong code
// let name = "Ashok";
// console.log(nam);

// ReferenceError: nam is not defined


// correct code

// let name = "Ashok";
// console.log(name);      ashok



// Q=5

// displayResult();
// ReferenceError: displayResult is not defined

// function displayResult() {
//     console.log("Result displayed successfully");
// }

// displayResult();
// Result displayed successfully


// Section 2: 

// Q=1

// let a = 10;
// let b = 20;
// let average = a + b / 2;
// console.log(average);  20

// Q=2

// Error	Meaning	Example
// Syntax Error	Mistake in writing code rules.	Missing )
// Runtime Error	Error occurs while program is running.	Accessing property of null
// Logical Error	Program runs but gives wrong output.	Using - instead of +

// Q=3

// console.log("Hello"
//     SyntaxError: missing ) after argument list

// console.log(score);
// ReferenceError: score is not defined

// Q=4

// let a = null;
// console.log(a.name);
// TypeError: Cannot read properties of null (reading 'name')

// let num = 10.5;
// console.log(num.toFixed(101));
// RangeError: toFixed() digits argument must be between 0 and 100

// Q=5

// let arr = [10, 20, 30, 40];

// for(let i = 1; i < arr.length; i++){
//     console.log(arr[i]);
// }

// let arr = [10, 20, 30, 40];

// for(let i = 0; i < arr.length; i++){
//     console.log(arr[i]);
// }


// Section 3

// Q=1

// Uncaught ReferenceError: discount is not defined
//     at script.js:9

// - Error Type: ReferenceError
// - Problem: The variable discount has not been defined.
// - Line Number: 9
// - File Name: script.js

// Q=2

// We should read the full error message carefully because it helps us find and fix errors quickly.

// It gives us three important pieces of information:
// 1. Error Type: What kind of error occurred.
// 2. Description: What is the problem in the code.
// 3. Location: In which file and line number the error occurred.


// Q=3

// console.log(marks);
// ReferenceError: marks is not defined
//     at Object.<anonymous> (script.js:1:13)

// Q=4

// let student = null;
// console.log(student.name);

// TypeError: Cannot read properties of null (reading 'name')

// Q=5

// let a = 10;
// let b = 20;
// console.log(b);


// Section 4

// Q=1

// try {
//   console.log(studentName);
//   console.log("This line will not run");
// } catch (error) {
//   console.log("Something went wrong");
// }
// console.log("Program continues"); Something went wrong
//                                     Program continue


// Q=2

// The purpose of try...catch is to handle errors in JavaScript and prevent the program from stopping unexpectedly.
// When an error occurs inside the try block, the remaining code inside the try block is skipped, 
// and execution moves to the catch block.

// try {
//     console.log("Start");
//     console.log(undefinedVariable);
//     console.log("This will not execute");
// }
// catch(error) {
//     console.log("Error handled");
// }

// Q=3

// try {
//     console.log(username);
// }
// catch(error) {
//     console.log("Username is not defined");
// }

// Q=4

// let a = null;

// try {
//     a.toString();
// }
// catch(error) {
//     console.log(error.message);
// }


// Q=5

// try {
//     let num = parseInt("Hello");

//     if (Number.isNaN(num)) {
//         throw new Error("Please enter a valid number");
//     }
//     console.log(num);
// }
// catch(error) {
//     console.log(error.message);
// }
// console.log("Program continues after error");


// Section 5

// Q=1

// function test() {
//   try {
//     return "From try";
//   } finally {
//     console.log("Finally runs");
//   }
// }
// console.log(test());        Finally runs
//                             From try


// Q=2

// The finally block is used to execute code whether an error occurs or not.
// - If return is used inside try, the finally block executes before the function returns its value.
// - If an error is re-thrown inside catch, the finally block executes before the error continues to propagate.


// Q=3

// function test() {
//     try {
//         console.log("Inside try");
//         return 100;
//     }
//     finally {
//         console.log("Cleanup done");
//     }
// }

// console.log(test());


// Q=4

// try {
//     console.log("Try started");
//     throw new Error("Something went wrong");
// }
// catch(error) {
//     console.log("Error caught");
//     throw error;
// }
// finally {
//     console.log("Finally executed");
// }

// Q=5

// try {
//     console.log("Task started");

//     throw new Error("Task error");
// }
// catch(error) {
//     console.log("Error handled");
// }
// finally {
//     console.log("Task finished");
// }


// Section 6:

// Q=1

// try {
//   throw "Invalid input";
// } catch (error) {
//   console.log("Caught:", error);
// }                                    Caught: Invalid input


// Q=2

// The throw keyword is used to create and generate a custom error in JavaScript.
// Programmers create and throw their own errors when input is invalid or when a condition is not satisfied.


// Q=3

// try {
//     let marks = parseInt("ABC");
//     if (Number.isNaN(marks)) {
//         throw new Error("Invalid marks");
//     }
//     console.log(marks);
// }
// catch(error) {
//     console.log(error.message);
// }

// Q=4

// function divide(a, b) {
//     if (b === 0) {
//         throw new Error("Cannot divide by zero");
//     }

//     return a / b;
// }

// try {
//     console.log(divide(10, 0));
// }
// catch(error) {
//     console.log(error.message);
// }


// Q=5

// function checkAge(age) {
//     if (age < 0) {
//         throw new Error("Age cannot be less than 0");
//     }
//     if (age > 120) {
//         throw new Error("Age cannot be greater than 120");
//     }
//     return "Valid age";
// }
// try {
//     checkAge(-5);
// }
// catch(error) {
//     console.log(error.message);
// }
// try {
//     checkAge(150);
// }
// catch(error) {
//     console.log(error.message);
// }


// Section 7:

// Q=1
// try {
//   console.log(x);
// } catch (e) {
//   console.log(e.name);
//   console.log(e.message);
// // }             ReferenceError
//                 x is not defined


// Q=2

// The Error object provides information about an error that occurs in JavaScript. I
// t helps programmers identify and debug errors.


// Q=3

// try {
//     let result = username;
// }
// catch(error) {
//     console.log("Error Name:", error.name);
//     console.log("Error Message:", error.message);
// }

// Q=4

// try {
//     let num = 12.345;
//     console.log(num.toFixed(200));
// }
// catch(error) {
//     console.log("Error Name:", error.name);
//     console.log("Error Message:", error.message);
// }

// Q=5

// try {
//     console.log(username);
// }
// catch(error) {
//     console.log("Error Name:", error.name);
//     console.log("Error Message:", error.message);
// }
// try {
//     let value = null;
//     console.log(value.name);
// }
// catch(error) {
//     console.log("Error Name:", error.name);
//     console.log("Error Message:", error.message);
// }


// Section 8

// Q=1

// console.log("Total calculated");
// console.warn("Value is missing");
// console.error("Calculation failed");
// output

// Total calculated
// Value is missing
// Calculation failed

// Q=2

// Method	Purpose	Use
// console.log()	Displays normal information.	Checking variable values and program flow.
// console.warn()	Displays a warning message.	When something is missing or may cause a problem.
// console.error()	Displays an error message.	When a serious problem occurs.
// debugger	Pauses program execution when DevTools is open.	Inspecting variables and debugging code.

// The debugger statement allows programmers to pause execution and check variable values step by step.


// Q=3

// let a = 45;
// let b = 55;
// let c = 65;
// console.log("First number:", a);
// let total = a + b;
// console.log("After adding 55:", total);
// total = total + c;
// console.log("After adding 65:", total);
// console.log("Final sum:", total);

// Q=4

// let username = "";
// let age = -5;
// if (username === "") {
//     console.warn("Warning: Username is missing");
// }
// if (age < 0) {
//     console.error("Error: Age cannot be negative");
// }

// Q=5

// function calculate(a, b) {
//     let sum = a + b;
//     debugger;
//     let result = sum * 2;
//     return result;
// }
// console.log(calculate(10, 20));

// Section 9

// Q=1

// let userName = "Aarav";
// console.log(username);      ReferenceError: username is not defined

// Q=2

// 1. Variable spelling mistakes: Using a different variable name causes a ReferenceError.
// 2. Missing brackets: Missing (), {}, or [] can cause a SyntaxError.
// 3. Incorrect loop conditions: Wrong starting index or condition may skip elements or access undefined values.
// 4. Using = instead of == or ===: Assignment instead of comparison can produce incorrect logic.
// 5. Forgetting to declare variables: Using undeclared variables can cause a ReferenceError.
// 6. Incorrect data types: Performing operations on incompatible values can cause unexpected results or errors.
// 7. Off-by-one errors: Using incorrect loop boundaries can skip or exceed array elements.
// 8. Case sensitivity mistakes: JavaScript treats name and Name as different variables.


// Q=3

// let firstName = "Aarav";
// console.log(firstName);

// Q=4

// let scores = [70, 80, 90];
// for (let i = 0; i < scores.length; i++) {
//     console.log(scores[i]);
// }

// Q=5

// let name = "Aarav";
// console.log(name);
// if (name === "Aarav") {
//     console.log("Welcome");
// }

// Section 10

// Q=1

// The first thing a programmer should do is carefully read the complete error message in the console.
// It helps identify the error type, problem description, and line number where the error occurred.

// Q=2

// 1. Read the Error Message: Understand the error type and description.
// 2. Find the Error Location: Check the file name and line number.
// 3. Inspect the Code: Look for spelling mistakes, missing brackets, or incorrect logic.
// 4. Fix and Test: Correct the problem and run the program again.
// 5. Verify the Output: Make sure the program works correctly without errors.


// Q=3


// let totalMarks = 450;

// console.log(totalMarks);


// Q=4

// let marks = 120;
// try {
//     if (marks < 0 || marks > 100) {
//         throw new Error("Marks must be between 0 and 100");
//     }
//     console.log("Valid marks:", marks);
// }
// catch(error) {
//     console.log("Validation Error:", error.message);
// }


// Q=5

// let age = 65;

// try {
//     if (age < 16 || age > 60) {
//         throw new Error("Age must be between 16 and 60");
//     }
//     console.log("Valid age");
// }
// catch(error) {
//     console.error("Error:", error.message);
// }
// finally {
//     console.log("Process finished");
// }