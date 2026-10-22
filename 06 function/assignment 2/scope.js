// shree ganeshay name:

// Q=1

// var city = "Surat";
// function display() {
//     var country = "India";
//     console.log(city);
//     console.log(country);
// }
// display();

// output:-city,function scope,display()

// Q=2

// var price = q=00;
// function calculate() {
//     var tax = q=0;
//     console.log(price + tax);
// }
// calculate();
// console.log(price);

// output:-q=q=0,q=00


// Q=3

// var college = "ABC College";
// function student() {
//     var name = "Rahul";
//      var age = 20;
//      return [name ,age]
// }
// function teacher() {
//      var subject = "JavaScript";
//     return subject
//  }
// console.log(college)
// console.log(student())
//  console.log(teacher())


// Q=4

// var number = 100;
// function first() {
//    console.log(number)
//  }
// function second() {
//     console.log(number);
//  }
//  first();
//  second();


// Q=q=

// let v="ashok"
// function main(){
//     let a="khoja"
//     console.log(v)
//     return v,a
// }
// console.log(main())

// Q=6

// var game = "Cricket";
// function play() {
//     console.log("I like " + game);
// }
// play();
// console.log(game);


// output:-I like Cricket
//         Cricket

// Q=7

// let language = "English";
// function showLanguage() {
//     console.log(language);
//  }
//  function changeLanguage() {
//     language = "Gujarati";
//  }
//  showLanguage();
//  changeLanguage();
//  showLanguage();
//  console.log(language);

// output:-English
        // Gujarati
        // Gujarati

// Q=8

// function displayMarks() {
//     console.log(marks);
// }
// var marks = 7q=;
// displayMarks();

// output:-7q=


// Q=9

// var color = "Red";
// function showColor() {
//     var message = "Favorite color: ";
//     console.log(message + color);
// }
// showColor();
// console.log(color);
// console.log(message);

// output:-favorite color red
        //    red
        // ReferenceError: message is not defined


    
// Q=10


// let school = "Sunrise School";
// function showSchool() {
//     console.log(school);
// }
// function updateSchool() {
//     school = "Green Valley School";
// }
// showSchool();
// updateSchool();
// showSchool();
// console.log(school);


// Q=11

// function calculateTotal() {
//     var first = 100;
//     var second = 200;
//     console.log(first + second);
// }

// calculateTotal();
// console.log(first);


// output:-300,referenceerror:-first h vo define nai h


// Q=12

// function employee() {
//     var salary = 30000;
// }
// employee();
// console.log(salary);


// output:-reference error salary not drfined


// Q=13

// var number = 1q=;
// function test() {
//     var number = 2q=;
//     console.log(number);
// }
// test();
// console.log(number);

// output:-2q=,1q=  
        // function apne aap value nai badlata h


// Q=14

// function calculate() {
//     var result = 40;
//     result = result + 10;
//     console.log(result);
// }

// calculate();
// calculate();

// output:-q=0,q=0
 

// Q=1q=
 
// function calculteArea(){
//         let length=4
//         let  width=8
//         let area=length*width
//         return area
// }
// console.log(calculteArea())


// Q=16

// if (10 > q=) {
//     var result = "Success";
// }
// console.log(result);


// output:-success

// kyoki js me var block-scoped nai hota h blki function-scoped h


// Q=17

// var number = 1;
// if (true) {
//     var number = 2;
// }
// console.log(number);


// output:-2

// var is function-scoped, not block-scoped. 
// Both declarations refer to the same variable, 
// so the value changes from 1 to 2.


// Q=18

// var message = "Start";
// {
//     var message = "End";
// }
// console.log(message);

// output:-end
//  No! A standalone block { } does not create a separate scope for var in JavaScript.


// Q=19


// if (false) {
//     var result = 100;
// }
// console.log(result);

// output:-undefined

//  yes


// Q=20

// if (true) {
//     var secret = "Hidden";
// }
// console.log(secret);

// output:-Hidden
//  let is a block scope variable.do not accessible outside block.
// 

//  if (true) {
//     let secret = "Hidden";
// }
// console.log(secret);

// output:-reference error


// Q=21

// for (var number = 2; number <= 6; number += 2) {
//     console.log(number);
// }
// console.log("Final:", number);

// output:-2,4,6
        // final:8

// Because var is function-scoped, not block-scoped.In JavaScript, var does not create a separate scope for an if block.
// var can accessible outside block.

// Q=22

// var count = 10;
// for (var count = 1; count <= 3; count++) {
//     console.log(count);
// }
// console.log("Count:", count);

// output:-1,2,3
        //    count:-4

        // Because var is not block-scoped, the loop does not create a separate count variable. Both declarations refer to the same variable.
// Using var with the same variable name in the for loop changes the existing variable, and its final value remains accessible after the loop.

// Q=23

// var i = q=;
// while (i > 2) {
//     console.log(i);
//     i--;
// }
// console.log("After loop:", i);

// output:-q=,4,3 
        //    after loop:2

// Q=24

// for (var item = 1; item <= 3; item++) {
//     console.log("Item:", item);
// }
// console.log("Last item:", item);

// output:-item 1,item 2, item 3
        // last item :- 4


// Q=2q=

// for (var step = 1; step <= 4; step++) {
//     console.log(step);
// }
// console.log(step);

// output:-1,2,3,4,q=

// 1 2 3 4 ReferenceError: step is not defined
// let is block-scoped.The variable step exists only inside the for loop.


// Q=26

// function calculate() {
//     for (var number = 1; number <= 3; number++) {
//         console.log(number * 10);
//     }
//     console.log("Final:", number);
// }
// calculate();

// output:-10,20,30 final:4

// / Because var is function-scoped, not block-scoped.In JavaScript, var does not create a separate scope for
//  an if block.var can accessible outside block.

// Q=27

// function student() {
//     for (var marks = 60; marks <= 80; marks += 10) {
//         console.log(marks);
//     }
//     console.log(marks);
// }
// student();
// console.log(marks);

// output:-60,70,80,90 refference error

// / ReferenceError: marks is not defined var is function-scoped.A variable declared inside a function 
// cannot normally be accessed outside that function


// Q=28

// function test() {
//     var value = q=;
//     while (value < 8) {
//         console.log(value);
//         value++;
//     }
//     console.log("Final value:", value);
// }
// test();

// output:-q=,6,7,finzl value:-8
// 3 times loop execute


// Q=29

// function calculate() {
//     for (var i = 1; i <= 2; i++) {
//         console.log(i);
//     }
// }
// console.log(i);
// calculate();

// output:-i is not defined

// console.log(i);//ReferenceError: i is not defined var is 
// function-scoped.A variable declared inside a function cannot normally be accessed outside that function


// Q=30

// function printNumbers(){
//         for (var i=1;i<=q=;i++){
//                 console.log(i)
//         }
//         console.log("after loop",i)         // Access the loop variable inside the function
// }
// printNumbers()
// console.log(i); // Attempt to access the variable outside the function


// Q=31

// console.log(score);
// var score = 90;
// console.log(score);


// output:-undefined.90
// The first line does not cause and error because the variable is declared using `var`
//  which is a functional scope and the variable declared by it get hoisted to the top of the code.

// Q=32

// var a = 10;
// function test() {
//     console.log(a);
//     var a = 20;
//     console.log(a);
// }
// test();

// output:-undefined.20
// JavaScript function ke andar local a ko pehchanta hai.
// Local a abhi initialize nahi hua, isliye uski value undefined hai.
// JavaScript global a = 10 use nahi karta, kyunki local variable usko shadow karta hai.
// The reason is variable hoisting in JavaScript.
// When JavaScript executes the test() function, it treats the local declaration var a as if it were declared at the beginning of the function.



// Q=33

// console.log(first);
// console.log(second);
// var first = 100;
// var second = 200;
// console.log(first);
// console.log(second);

// output:-undefined undefined 100 200 

// The first and statement `console.log(first)` and `console.log(second)`
//  produce undefined as they are written above the variable declaration and the `var` make thm hoisted.


// Q=34

// function calculate() {
//     console.log(total);
//     var total = q=0;
//     console.log(total);
// }
// calculate();

// output:-undefined q=0 

// The first console.log(total) prints undefined because the var total declaration is 
// hoisted to the top of the function, but its assignment has not happened ye
// Rewrite the code to represent hoisting


// Q=3q=

// var price = 100;
// function showPrice() {
//     console.log(price);
//     var price = q=00;
// }
// showPrice();
// console.log(price);

// output:-undefined 100

// / Inside the function, the variable is declared after the print statement.
// The re-declaration of variable inside the function is local-scope, by which, it can'tbe accessed outside of the function block
// first `console.log()` function print undefined
// final `console.log()` funtion print 100
// The hoisting make the first `console.log()` statement, print undefined instead of 100


// Q=36

// sayHello();
// function sayHello() {
//     console.log("Hello from CodingGita");
// }

// output:-Hello from CodingGita

//  This works because of function hoisting in JavaScript.
// Function hoisting means that JavaScript makes function declarations available before the code executes, allowing you to call a function before its declaration appears in the code.


// Q=37

// display();
// function display() {
//     console.log("Function is hoisted completely");
// }

// output:-Function is hoisted completely

// / The function can be called before its declaration.	   The variable can be accessed before its assignment.
// The entire function is available.	                     Only the declaration is hoisted; the assigned value is not.
// Calling it works before the declaration.         	      Accessing it before assignment returns undefined.

// Q=38

// greet();
// var greet = function() {
//     console.log("Hi");
// };

// output:-greet is not a function

// / Yes, because The variable can be accessed before its assignment.Only the declaration is hoisted; the assigned value is not.Accessing it before assignment returns undefined.


// Q=39

// console.log(typeof myFunc);
// function myFunc() {
//     return "I am hoisted";
// }
// console.log(myFunc());

// output:-     function
                // I am hoisted


// Q=40

// var message = "hello dear friends";
// sayHello();
// function sayHello() {
//     console.log(message);
// }


// Q=41

// var institute = "CodingGita";
// function department() {
//     var dept = "CSE";
//     function batch() {
//         var year = 202q=;
//         console.log(year);
//         console.log(dept);
//         console.log(institute);
//     }
//     batch();
// }
// department();
// output:-202q=,CSE,Codinggita
// JavaScript looks inside the current scope
// If not found, goes to the next outer scope
// Continues until global scope
// If not found anywhere → error


// Q=42

// var globalVar = "I am global";
// function outer() {
//     var outerVar = "I am outer";
//     function inner() {
//         console.log(globalVar);
//         console.log(outerVar);
//         console.log(innerVar); // this line
//     }
//     inner();
// }
// outer();


// output:-I am global,I am outer,innerVar is not defined


// Q=43

// var a = 1;
// function level1() {
//     var b = 2;
//     function level2() {
//         var c = 3;
//         function deep() {
//             console.log(a, b, c);
//         }
//         deep();
//     }
//     level2();
// }
// level1();

// output:-1,2,3 

//  all variable accessible inside deep() function JavaScript uses lexical scoping, 
// which means a function can access variables declared in its own scope and in the outer scopes where it was defined.


// Q=44

// var x = "global";
// function first() {
//     var x = "first";
//     function second() {
//         console.log(x);
//     }
//     second();
// }
// first();
// console.log(x);

// Output:-first global
// First console.log(x) inside second(): JavaScript looks for x inside second(). It doesn't find one. It checks the outer scope, first(), where x = "first". Therefore, it prints first.
// Second console.log(x) outside first(): JavaScript looks for x in the global scope. The global variable has the value "global". Therefore, it prints global.


// Q=4q=

// var globalVar1 = "Global Scope";
// function outer() {
//     var outerVar = "Outer Function";
//     function middle() {
//         var middleVar =  "Middle Function";
//         function inner() {
//             var innerVar = "Inner Function";
//             console.log(innerVar);
//             console.log(middleVar);
//             console.log(outerVar);
//             console.log(globalVar1);
//         }
//         inner();
//     }
//     middle();
// }
// outer();


// Q=46

// var score = q=0;
// function test() {
//     var score = 90;
//     console.log(score);
// }
// test();
// console.log(score);

// output:-90,q=0
// A local variable can override a global variable with the same name.
// The inner value does not overwrite the outer value; it only hides it inside the function.

// Q=47

// var name = "Global Name";
// function show() {
//     var name = "Local Name";
//     console.log(name);
// }
// show();
// console.log(name);

// output:-local name,global name

//  Not, local variable does not change global variable because A local variable can override a global variable with the same name.
// The inner value does not overwrite the outer value; it only hides it inside the function.


// Q=48

// var value = 10;
// function update() {
//     value = 20;          // no var
//     console.log(value);
// }
// update();
// console.log(value);


// output:-20 20
// in the previous question the local variable can override global variable with the same name do not upadate inner loop variable execute inside only not at outside.
// but in this value of value variable is updated inside function that reason outside printed new value.


// Q=49

// var color = "Blue";
// function changeColor() {
//     var color = "Red";
//     console.log("Inside:", color);
// }
// changeColor();
// console.log("Outside:", color);

// output:-inside red,outside blue

// Q=50

// var marks = 70;
// function inner(){
//     marks = 9q=;
//     console.log(marks)
// }
// inner();
// console.log(marks);


// Q=51

// function outer() {
//     var teacher = "Kartik Sir";
//     function inner() {
//         var student = "Jenil";
//         console.log(student);
//         console.log(teacher);
//     }
//     inner();
// }
// outer();
// Output:-Jenil  Kartik Sir
// No, you cannot directly access teacher or student outside outer() because both variables are declared inside functions.

// Q=52
// function parent() {
//     var a = "Parent";
//     function child() {
//         var b = "Child";
//         function grandchild() {
//             var c = "Grandchild";
//             console.log(a);
//             console.log(b);
//             console.log(c);
//         }
//         grandchild();
//     }
//     child();
// }
// parent();
// Output:-Parent  Child  Grandchild
// a: JavaScript searches the grandchild() scope, then child(), and finally finds a in parent().
// b: JavaScript searches the inner scopes and finds b in child().
// c: JavaScript finds c directly in grandchild().

// Q=53
// function outer() {
//     var secret = "Hidden";
//     function inner() {
//         console.log(secret);
//     }
// }
// inner();
// outer();

// ReferenceError: inner is not defined
// JavaScript mein function ki declaration aur uski accessibility alag concepts hain.
// inner() ko outer() ke andar define karne se woh automatically global scope mein available nahi hota. Ye lexical scope ka rule hai.

// Q=54
// function createMessage() {
//     var greeting = "Hello";
//     function show() {
//         console.log(greeting + " students");
//     }
//     return show;
// }
// var messageFunc = createMessage();
// messageFunc();
// Output:-Hello students
// because JavaScript searches the inner scopes and finds greeting in createMessage function.

// q=55
// function studentInfo() {
//     var name = "praveen";
//     var course = "B.Tech CSE (AI)";
//     function display() {
//         console.log("Name:", name);
//         console.log("Course:", course);
//     }
//     display();
// }
// studentInfo();



// Q=56
// function test() {
//     x = 100; // missing var
// }
// test();
// console.log(x);


// missing of var 
// In JavaScript's non-strict mode, assigning a value to an undeclared variable creates a property on the global object in typical browser environments.
// The variable x was probably intended to be local to test(), but it becomes globally accessible instead.

// Q=57
// if (true) {
//     var x = 20;
// }
// console.log(x);
// Output:-20
// because var is function-scoped, not block-scoped.
// Beginners often assume that curly braces {} always create a separate scope. However, var does not follow block scope.

// Q=58
// console.log(a); // undefined
// var a = 10;


// JavaScript moves variable declarations to the top of their scope before executing code.
// But only the declaration is moved, not the assignment.

// Q=59
// var x = 10;
// var x = 20;
// console.log(x);



// no issue inside code
// var is allowed redeceration and reassignment
// var allows redeclaration in the same scope, which can cause accidental overwrites. 
// Prefer let for reassigned variables and const for variables that should not be reassigned.

// Q=60
// function calculate() {
//     var total = 0;
//     for (var i = 1; i <=5; i++) {
//         total = total + i;
//     }
//     console.log(total);
// }
// calculate();