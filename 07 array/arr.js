
// # 1. What Is an Array?


// Q=1

// An array is an ordered collection of values.
// Each value has a unique index (position).

// Q=2

// index


// Q=3

// 0


// Q=4

// var numbers = [10, 20, 30, 40]
// console.log(numbers[2])

// Q=5

// var numbers = [10, 20, 30, 40]
// console.log(numbers[3])




// # 2. Creating Arrays


// Q=1

// 1. Using square brackets (recommended)
// 2. Using the Array constructor (less common)


// Q=2

// 1. Using square brackets (recommended)

// Q=3

// let student=["Jenil", "Mahir", "Priyesha","Yashvi"]

// Q=4

// let marks=[85,90,78]


// Q=5

// let arr = new Array(5);



// # 3. Accessing Values in an Array


// Q=1

// console.log(students[5]);


// Q=2

// var students = ["Jenil", "Mahir", "Priyesha"];
// console.log(students[0]);   jenil


// Q=3

// var students = ["Jenil", "Mahir", "Priyesha"];
// console.log(students[2]);  Priyesha

// Q=4

// undefined

// Q=5

// let colors=["red","blue","orange","yellow"]
// console.log(colors[0])



// # 4. Updating Values

// Q=1

// let array=[50,45,54,56];
// array[1]=46
// console.log(array)

// Q=2

// var marks = [80, 75, 90];
// marks[1]=95
// console.log(marks)


// Q=3

// yes

// Q=4

// False

// Q=5

// Yes


// # 5. Array Length

// Q=1

// length

// Q=2

// var arr = [1, 2, 3, 4]
// console.log(arr.length)  4

// Q=3


// var arr = []
// console.log(arr.length) 0


// Q=4

// beacuse in array in Element in count

// Q=5

// length is a property, not a function call.


// # 6. Looping Through Arrays

// Q=1

// for (ele of marks){
//     console.log()
// }
// for (let i=0;i<Array.length;i++)


// Q=2

// for (let i=0;i<Array.length;i++)

// Q=3

// let arr=[10,20,30,40]
// let i=0
// while (i<arr.length){
//     i++
//     console.log(arr[i])

// }  access later

// Q=4

// let students=["ashok","khoja","jaat","nagaur"]
// for(let i=0;i<students.length;i++){
//     console.log(students[i])
// }

// Q=5

// -1


// Q=6

// let subject=["python","html","css","js"]
// for (names of subject){
//     console.log(names)
// }

// Q=7

// let arr = [10, 20, 30];


// for (let value of arr) {
//     console.log(value);
// }


// const colors = ["Red", "Blue", "Green"]
// for (const color of colors) {
//     console.log(color.indexOf(color));
// }   0,0,0



// # 7. Adding Elements to Arrays


// Q=1

// push

// Q=2

// unshift

// Q=3

// let nums = [1, 2, 3];
// nums.push(4)
// console.log(nums)

// Q=4

// let nums = [1, 2, 3];
// nums.unshift(0)
// console.log(nums)

// Q=5

// yes

// # 8. Removing Elements

// Q=1

// pop

// Q=2

// shift

// Q=3

// let nums = [100, 200, 300, 400, 500];
// nums.pop();
// console.log(nums)

// Q=4

// let nums = [100, 200, 300, 400, 500];
// nums.shift();
// console.log(nums)

// Q=5

// yes


// # 9. Searching in Arrays

// Q=1

// 1

// Q=2

// -1

// Q=3

// const names = ["Jenil", "Mahir", "Arjun"];
// console.log(names.indexOf("Mahir"));  1

// Q=4

// const names = ["Jenil", "Mahir", "Arjun"];
// console.log(names.indexOf("Krishna"));  -1


// Q=5

// const names = ["Jenil", "Mahir", "Arjun"];
// names.push("priyesha")
// console.log(names.indexOf("priyesha"))


// # 10. Array with Different Data Types

// Q=1

// yes

// Q=2

// let arr=[1,"ashok",true,null]
// console.log(arr)

// Q=3
// let arr=[1,"ashok",true,null]
// for(let i=0;i<arr.length;i++){
//     console.log(typeof(arr[i]))
// }

// Q=4

// const data = [100, "Hello", true, null];
// console.log(typeof data[0])

// Q=5

// const data = [100, "Hello", true, null];
// console.log(typeof data[2])


// # 11. Array of Arrays (Matrix) – 2D Arrays

// Q=1

// const marks = [
//     [85, 90],
//     [70, 75],
//     [88, 82],
//     [60, 65]
// ];
// for (let i=0;i<marks.length;i++){
//     console.log(marks[i][1])
// }


// Q=2


// const marks = [
//     [85, 90, 78],
//     [70, 75, 80],
//     [88, 82, 95],
//     [60, 65, 70]
// ];

// console.log(marks[2])


// Q=3

// let matrix = [
//     [1, 2, 3, 4],
//     [5, 6, 7, 8],
//     [9, 10, 11, 12]
// ];

// let total = matrix.length * matrix[0].length;

// console.log("Total elements:", total);


// Q=4

// let matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];

// matrix[1][1] = 0;

// console.log(matrix);


// Q=5

// let matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// console.log(matrix[0][2]);



// // # 12. Real-World Example
// const marks = [
//     [85, 90, 92], // Jenil
//     [70, 75, 80], // Arjun
//     [88, 82, 89]  // Krishna
// ];

// for (let i = 0; i < marks.length; i++) {
//     const studentMarks = marks[i];
//     const total = studentMarks[0] + studentMarks[1] + studentMarks[2];
//     const avg = total / 3;
//     console.log("Student " + (i + 1) + " average: " + avg);
// }
// // 1 marks[i] represents the complete array of marks for one student.
// // 2 marks.length tells us how many students are present in the array.Use marks.length to make your code dynamic and reusable
// // 3 - studentMarks[0] = 70 studentMarks[1] = 75 studentMarks[2] = undefined, because the third mark doesn't exist.
// // In JavaScript, adding a number to undefined produces NaN (Not a Number). Therefore, Arjun's average will also be NaN.

// // 13
// // 1
// const arr13 = [10, 20, 30];
// console.log(arr13[3]); //undefined
// // 2
// // arr[arr.length] = 10; // Actually, this code is not wrong. It adds 10 to the end of the array.
// // 3
// let arr = [10, 20, 30];
// arr[arr.length] = 40;// Note that 40 is added after 30; it does not replace 30.
// // 4
// // A sparse array is an array that has one or more empty slots between its elements or at the end. 
// // These slots are not the same as elements containing undefined
// let arr134 = [10, 20, 30];
// arr134[5] = 60;
// console.log(arr134);
// console.log(arr134.length);
// // 5
// false
// // 6
// // Array: Ordered collection accessed using indexes.
// // Object: Collection of key-value pairs accessed using property names or keys.


// // # 14. Practice Exercises
// // 1
// const numbers = [12, 7, 18, 25, 4, 9, 30];
// for(const i of numbers){
//     if(i%2==0){
//         console.log(i)
//     }
// }

// // 2
// const cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara", "Bhavnagar"];
// for(let i=cities.length-1;i>=0;i--){
//     console.log(cities[i])
// }

// // 3
// const scores = [12, 45, 7, 89, 23];
// let largnum = -Infinity;
// let secondlarg = 0;
// for(let i of scores){
//     if(i>largnum){
//         largnum=i
//     }
// }
// for(let j of scores){
//     if (largnum>j && secondlarg<j){
//         secondlarg=j
//     }
// }
// console.log(secondlarg)

// // 4
// const colors = ["Red", "Blue", "Green", "Yellow"];
// colors.push("Purple")
// colors.unshift("Black")
// console.log(colors)

// // 5
// const matrix145 = [
//     [10, 20, 30],
//     [40, 50, 60]
// ];
// let total=0;
// for(let i of matrix145){
//     for(let j of i){
//         total+=j
//     }
// }
// console.log(total)

// // 6
// const marks146 = [45, 67, 89, 32, 76, 91, 54];
// let count6 = 0;
// for(let i of marks146){
//     if(i>50){
//         count6+=1
//     }
// }
// console.log(count6)

// // 7
// const matrix147 = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];
// for(let i=0;i<=matrix147.length-1;i++){
//     for(let j=0;j<=matrix147[0].length-1;j++){
//         if(i==j){
//             console.log(matrix147[i][j])
//         }
//     }
// }


// # 15. Multiple Choice Questions
// 1 d
// 2 c
// 3 c
// 4 c
// 5 b
// 6 d
// 7 b


// Q=16

// 1

// // //16-A Mini Assignment 1: Shopping Cart Calculator
// const cart = [
//     ["Laptop", 45000, 1],
//     ["Mouse", 800, 2],
//     ["Keyboard", 1500, 1],
//     ["Headphones", 2500, 1]
// ];
// let grandTotal = 0;
// for (let i = 0; i < cart.length; i++) {
//     let productpice = cart[i][1] * cart[i][2];
//     grandTotal += productpice
//     console.log(`
//             Product:${cart[i][0]}
//             Price:${cart[i][1]}
//             Quantity:${cart[i][2]}
//             Item Total:${productpice}`)



// }
// console.log(grandTotal)
// if (grandTotal > 50000) {
//     let discount = 0.9
//     grandTotal = grandTotal * discount
// }
// console.log(grandTotal)


// 16-B Mini Assignment 2: Classroom Attendance Tracker

// const attendance = [
//     ["Jenil", ["P", "P", "A", "P", "P"]],
//     ["Mahir", ["P", "A", "P", "P", "A"]],
//     ["Yashvi", ["P", "P", "P", "P", "P"]],
//     ["Arjun", ["A", "A", "P", "P", "A"]]
// ];
// let heigest=-Infinity;
// let nameOfStudent=""
// for (let i=0;i<attendance.length;i++){
//     let present=0;
//     let abesnt=0;
    
//     for (let j=0;j<attendance[0][1].length;j++){
//         if (attendance[i][1][j]==="P"){
//             present++
//         }else{
//             abesnt++
//         }
//     }
//     let attendancepercent=((present)*100)/(present+abesnt);
//     let status=""
//     if (attendancepercent>=75){
//         status="Best"
//     }else{
//         status="low Attendance"
//     }
//     if (attendancepercent>heigest){
//         heigest=attendancepercent
//         nameOfStudent=attendance[i][0]
//     }
//     console.log(`
//         Name:${attendance[i][0]}
//         Present:${present}
//         Absent:${abesnt}
//         Attendance:${attendancepercent}%
//         Status:${status}`)

// }
// console.log(`The student with the heigest aattendance in th class is the ${nameOfStudent} and the attdence is ${heigest}`)


//16-C Mini Assignment 3: Movie Rating Analyzer

// const movies = [
//     ["Inception", [9, 8, 9, 10, 8]],
//     ["Avatar", [7, 8, 7, 6, 8]],
//     ["Interstellar", [10, 9, 9, 10, 9]],
//     ["Joker", [8, 7, 8, 9, 8]]
// ];
// let heigest=-Infinity
// let movieWithHeigest=""
// for (let i=0;i<movies.length;i++){
//     let verdictOfMovie=""
//     let average=0
//     let totalRating=0;
//     let count=0
//     for (let j=0;j<movies[0][1].length;j++){
//         totalRating+=movies[i][1][j];
//         count++
//     }

//     average=totalRating/count
//     if (average>=9){
//         verdictOfMovie="Excellent"

//     }else if (7<=average<9){
//         verdictOfMovie="Good"
//     }else{
//         verdictOfMovie="average"
//     }
//     if (average>heigest){
//         heigest=average;
//         movieWithHeigest=movies[i][0]
//     }
//     console.log(`
//         Movie:${movies[i][0]}
//         Ratings:${movies[i][1]}
//         Average Rating:${average}
//         Verdict:${verdictOfMovie}`)

// }
// console.log(`the movie with the heigest rating are the ${movieWithHeigest} and the rating are the ${heigest}`)


//16-D Mini Assignment 4: Temperature of the Week

// const temperatures = [
//     ["Monday", 32],
//     ["Tuesday", 35],
//     ["Wednesday", 30],
//     ["Thursday", 28],
//     ["Friday", 33],
//     ["Saturday", 36],
//     ["Sunday", 31]
// ];
// let heigest=-Infinity
// let heigetsTempDay=""
// let lowest=Infinity
// let lowestTempDay=""
// let total=0;
// for (let i=0;i<temperatures.length;i++){
//     console.log(`${temperatures[i][0]} temperature is the ${temperatures[i][1]}`)
//     if (temperatures[i][1]>heigest){
//         heigest=temperatures[i][1]
//         heigetsTempDay=temperatures[i][0]
//     }
//     if (temperatures[i][1]<lowest){
//         lowest=temperatures[i][1]
//         lowestTempDay=temperatures[i][0]
//     }
//     total+=temperatures[i][1]
//     if (temperatures[i][1]>=35){
//         console.log(`Heat Alert on ${temperatures[i][0]}`)

//     }
// }
// let average=total/7;
// console.log(`
//     The heigest temperature of the week is ${heigest} on the day ${heigetsTempDay} 
//     The lowest temerature of the week is ${lowest} on the day ${lowestTempDay}
//     And the average temperature of the week is ${average}`)


// Q=17

// 1
// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90],
//     [11, 22, 33]
// ];

// for (var i = 0; i < matrix.length; i++) {
//     console.log(matrix[i][1]);
// }

// 2

// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90],
//     [11, 22, 33]
// ];

// for (var i = 0; i < matrix.length; i++) {
//     console.log(matrix[i][1]);
// }

// 3

// var matrix = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33],
//     [44, 55, 66, 77]
// ];

// for (var i = 0; i < matrix.length; i++) {
//     console.log(matrix[i][i]);
// }

// // 4

// var matrix = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33],
//     [44, 55, 66, 77]
// ];

// for (var i = 0; i < matrix.length; i++) {
//     console.log(matrix[i][matrix.length - 1 - i]);
// }


// 5

// var matrix = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33]
// ];

// var last = matrix.length - 1;

// for (var i = 0; i < matrix[last].length; i++) {
//     console.log(matrix[last][i]);
// }

// 6

// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90],
//     [11, 22, 33]
// ];

// for (var i = 0; i < matrix.length; i++) {
//     console.log(matrix[i][0]);
// }


// 7


// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// for (var i = 0; i < matrix[0].length; i++) {
//     console.log(matrix[0][i]);
// }

// for (var i = 1; i < matrix.length; i++) {
//     console.log(matrix[i][matrix[0].length - 1]);
// }

// for (var i = matrix[0].length - 2; i >= 0; i--) {
//     console.log(matrix[matrix.length - 1][i]);
// }

// for (var i = matrix.length - 2; i > 0; i--) {
//     console.log(matrix[i][0]);
// }

// 8

// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// for (var i = 0; i < matrix.length; i++) {
//     for (var j = matrix[i].length - 1; j >= 0; j--) {
//         console.log(matrix[i][j]);
//     }
// }

// 9

// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// for (var j = 0; j < matrix[0].length; j++) {
//     for (var i = 0; i < matrix.length; i++) {
//         console.log(matrix[i][j]);
//     }
// }


// 10

// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// var top = 0;
// var bottom = matrix.length - 1;
// var left = 0;
// var right = matrix[0].length - 1;

// while (top <= bottom && left <= right) {

//     for (var i = left; i <= right; i++) {
//         console.log(matrix[top][i]);
//     }
//     top++;

//     for (var i = top; i <= bottom; i++) {
//         console.log(matrix[i][right]);
//     }
//     right--;

//     for (var i = right; i >= left; i--) {
//         console.log(matrix[bottom][i]);
//     }
//     bottom--;

//     for (var i = bottom; i >= top; i--) {
//         console.log(matrix[i][left]);
//     }
//     left++;
// }