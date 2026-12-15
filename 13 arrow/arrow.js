// shree ganesh name:

// const { useState } = require("react")

// Section 1

// Q=1

// const greet = () => {
//     console.log("Hello Students!");
// };
// greet();      hello students


// Q=2.

// const welcome = () => {
//     console.log("Welcome to JavaScript");
// }
// welcome();

// Q=3

// An Arrow Function is a shorter and simpler way to write a function in JavaScript.

// normal function
// function greet() {
//     console.log("Hello Students!");
// }
// greet();

// Arrow function

// const greet = () => {
//     console.log("Hello Students!");
// };
// greet();

// Q=4

// const sayHello=() =>{
//     console.log("Hello Students")
// }
// sayHello()


// Q=5

// const introduce=()=> {
//     console.log("I am learning arrow functions");
// }
// introduce()


// Section 2

// Q=1

// const add = (a, b) => {
//     console.log(a + b);
// };
// add(15, 25);   40

// Q=2

// const multiply = (a, b) => {
//     console.log(a * b);
// };
// multiply(4, 5);    20


// Q=3

// const functionName = (parameters) => {
//     // Function body
// };

// const functionName – Stores the function in a variable.
// (parameters) – Values received by the function.
// => – Indicates an arrow function.
// { } – Contains the code that the function executes.

// Q=4

// const subtract=(a,b)=>{
//     console.log(a-b)
// }
// subtract(25,80)

// Q=5

// const greet=(a,b,c)=>{
//     console.log(a+b+c)
// }
// greet(20,30,40)


// Section 3

// Q=1

// const square = num => {
//     console.log(num * num);
// };
// square(6); 36

// Q=2

// const greet = name=> {
//     console.log("Hello " + name);
// };
// greet("Rahul");

// Q=3


// const square = num => num * num;
// const squareWithParens = (num) => num * num;

// Q=4

// const para=name=>{
//     console.log("learning javascript is fun!")
// }
// para()

// Q=5

// 1

// const parameters=num=>{
//     console.log(num)
// }
// parameters(45)

// 2

// const singal=(num)=>{
//     console.log(num**3)
// }
// singal(9)

// 3

// const two=(num,other)=>{
//     console.log(num*other)
// }
// two(25,78)

// Section 4

// Q=1
// const multiply = (a, b) => {
//     return a * b;
// };
// console.log(multiply(7, 8));  56

// Q=2

// const divide = (a, b) => {
//    console.log(a / b)  ;
// };
// divide(20, 5);

// Q=3

// return=return in value in returns and values in function in again agina in useState


// Q=4

// const squar=(num)=>{
//     return num*num
// }
// console.log(squar(5))

// Q=5

// const marks = (num) => {
//     if (num >= 40) {
//         return "Pass";
//     } else {
//         return "Fail";
//     }
// };
// console.log(marks(45)); // Output: "Pass"

// Section 5 

// Q=1

// const double = num => num * 2;
// console.log(double(12)); 24

// Q=2

// const add = (a, b) => {return a + b;}
// console.log(add(10, 15));

// Q=3

// If an arrow function contains only one expression that returns a value, we can remove curly braces { } and the return keyword.
// This is called Implicit Return.

// Q=4

// const square = (num) => {
//     return num * num;
// };
// console.log(square(8))

// Q=5

// const total=(a,b)=>{
//     return a+b/2
// }
// console.log(total(15,45))


// Section 6

// Q=1

// const getStudent = () => ({
//     name: "Rahul",
//     age: 20
// });

// console.log(getStudent());     { name: 'Rahul', age: 20 }


// Q=2

// const getStudent = () => ({
//     name: "Rahul",
//     age: 20
// });
// console.log(getStudent());


// Q=3

// If we want to return an object using implicit return, we must wrap the object inside parentheses ().

// Q=4

// const createBook=()=>({
//     title:"good happyness",
//     author:"ashok khoja"
// })
// console.log(createBook())

// Q=5

// function getUser() {
//     return {
//         id: 101,
//         name: "Krishna"
//     };
// }

// console.log(getUser())

// Section 7

// Q=1

// const greet = (name = "Guest") => {
//     console.log("Hello " + name);
// };

// greet();
// greet("Arjun"); Hello Guest
//                 Hello Arjun

// Q=2

// const greet = (name = "Guest")=> {
//     console.log("Hello " + name);
// };

// greet();


// Q=3

// We can also provide default values to arrow function parameters.
// If no argument is passed, the default value is used.


// Q=4

// const welcome=(name="student")=>{
//     console.log("welcome",[name])
// }
// welcome()

// Q=5

// const sum=(a,b=10)=>{
//     return a+b
// }
// console.log(sum(5))



// section 8

// Q=1

// const numbers = [10, 20, 30, 40];

// numbers.forEach(num => {
//     console.log(num);
// });    10,20,30,40


// Q=2

// const numbers = [5, 10, 15];
// numbers.forEach(num =>{
//     console.log(num * 2);
// });


// Q=3

// forEach() is used to execute a function for every element of an array.

// Q=4

// const fruits = ["Apple", "Banana", "Mango"];
// fruits.forEach(fal=>{
//     console.log(fal)
// })


// Q=5

// const number=[2,4,6,8]
// number.forEach(array=>{
//     console.log(array)
// })

// Q=6

// const students = [
//     { name: "Jenil", marks: 85 },
//     { name: "Krishna", marks: 92 },
//     { name: "Arjun", marks: 78 },
//     { name: "Rahul", marks: 95 }
// ];
// students.forEach(student => {
//     console.log(`${student.name} scored ${student.marks} marks`);
// });

// Q=7

// const cart = {
//     id: 101,
//     items: [
//         { product: "Laptop", price: 45000, quantity: 1 },
//         { product: "Mouse", price: 800, quantity: 2 },
//         { product: "Keyboard", price: 1500, quantity: 1 }
//     ]
// };
// cart.items.forEach(p => {
//     const total=p.price*p.quantity
//     console.log(`${p.product} and price total ${total}`)
// });



// B. map()

// Q=1

// const numbers = [1, 2, 3, 4];
// const squares = numbers.map(num => num * num);
// console.log(squares);  [1,4,9,16]

// Q=2

// const numbers = [10, 20, 30];
// const result = numbers.map(num =>  num + 5);
// console.log(result);

// Q=3
// Both map() and forEach() are array methods used to iterate over items, but they serve two very different purposes:


// Q=4

// const number=[5,10,15,20]
// const result=number.map(num=>num+10);
// console.log(result)

// Q=5

// const names=["rahul","krishna","arjun"]
// const result=names.map(name => name.toUpperCase())
// console.log(result)


// Q=6

// const movies = [
//     { title: "Inception", rating: 8.8 },
//     { title: "Interstellar", rating: 8.6 },
//     { title: "The Dark Knight", rating: 9.0 },
//     { title: "Tenet", rating: 7.5 }
// ];
// const upper = movies.map(movie => movie.title.toUpperCase());
// console.log(upper);

// Q=7

// const students = [
//     { name: "Jenil", marks: 85 },
//     { name: "Krishna", marks: 92 },
//     { name: "Arjun", marks: 78 },
//     { name: "Rahul", marks: 95 }
// ];
// const updatedStudents = students.map(student => ({
//     name: student.name,
//     updatedMarks: student.marks + 5
// }));
// console.log(updatedStudents);


// C. filter()

// Q=1

// const numbers = [10, 15, 20, 25, 30];
// const result = numbers.filter(num => num >= 20);
// console.log(result);  20,25,30

// Q=2

// const numbers = [5, 12, 18, 7, 25];
// const result = numbers.filter(num =>     num > 10);
// console.log(result);

// Q=3

// filter() is used to create a new array containing only those elements that satisfy a given condition.


// Q=4

// const numbers=[11, 14, 17, 20, 23, 26];
// const result=numbers.filter(num=> num%2==0)
// console.log(result)

// Q=5

// const marks = [75, 88, 92, 60, 85, 70];
// const result=marks.filter(score => score>=80)
// console.log(result)

// Q=6

// const movies = [
//     { title: "Inception", rating: 8.8 },
//     { title: "Interstellar", rating: 8.6 },
//     { title: "The Dark Knight", rating: 9.0 },
//     { title: "Tenet", rating: 7.5 }
// ];

// const result=movies.filter(movie => movie.rating>=8.5)
// console.log(result)

// Q=7

// const cart = {
//     id: 101,
//     items: [
//         { product: "Laptop", price: 45000, quantity: 1 },
//         { product: "Mouse", price: 800, quantity: 2 },
//         { product: "Keyboard", price: 1500, quantity: 1 },
//         { product: "Headphones", price: 2500, quantity: 1 }
//     ]
// };
// const result = cart.items.filter(item => item.price * item.quantity > 2000);
// console.log(result);


// D. reduce()

// Q=1

// const fruits = ["Apple", "Banana", "Mango", "Apple", "Orange"];
// const result = fruits.reduce((acc, fruit) => {
//     return acc + fruit + " ";
// }, "");
// console.log(result);

// Q=2

// const numbers = [5, 10, 15, 20];

// const total = numbers.reduce((sum, num) => {
//     return sum + num;
// }, 0);

// console.log(total);

// Q=3

// reduce() is used to reduce all array elements into a single value.


// Q=4
// const str = "CodingGita";
// const result = str.split("").reduce((count, cha) => {
//     count[cha] = (count[cha] || 0) + 1;
//     return count;
// }, {});
// console.log(result);

// Q=5

// const array=[2, 3, 4, 5];
// const result=array.reduce((sum,num)=>{
//     return sum+num
// },0)
// console.log(result)

// Q=6/

// const cart = {
//     id: 101,
//     items: [
//         { product: "Laptop", price: 45000, quantity: 1 },
//         { product: "Mouse", price: 800, quantity: 2 },
//         { product: "Keyboard", price: 1500, quantity: 1 },
//         { product: "Headphones", price: 2500, quantity: 1 }
//     ]
// };
// const result = cart.items.reduce((total, item) => {
//     return total + (item.price * item.quantity);
// }, 0);
// console.log(result);

// Q=7


// const data = {
//     movies: [
//         { name: "Dangal", rating: 8.3, yearOfRelease: 2016 },
//         { name: "Inception", rating: 8.8, yearOfRelease: 2010 },
//         { name: "3 Idiots", rating: 8.4, yearOfRelease: 2009 },
//         { name: "Interstellar", rating: 8.7, yearOfRelease: 2014 },
//         { name: "Avatar", rating: 7.9, yearOfRelease: 2009 }
//     ]
// };
// const result = data.movies.reduce((acc, movie) => {
//     if (!acc[movie.yearOfRelease]) {
//         acc[movie.yearOfRelease] = [];
//     }
//     acc[movie.yearOfRelease].push(movie.name);
//     return acc;
// }, {});
// for (let year in result) {
//     console.log(year + " : " + result[year].join(", "));
// }

