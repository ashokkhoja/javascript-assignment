// section 1

// Q=1

// const book={
//     title:"good",
//     author:"ashok",
//     pages:88
// }
// console.log(book)

// Q=2

// const object={
   
//   username: "coder_123", 
//   age: 21,             
//   isActive: true         
// };


// Q=3

// const person = {
//   name: "Aarav Sharma",         
//   age: 22,                       
//   isEmployed: true,              
//   skills: ["JavaScript", "HTML", "CSS"],
//   address: {                     
//     city: "Ahmedabad",
//     state: "Gujarat",
//     pincode: 380001
//   }
// };

// console.log(person)


// Q=4

// const person = {
//   name: "Aarav Sharma",         
//   age: 22,                       
//   isEmployed: true,              
//   skills: ["JavaScript", "HTML", "CSS"],
//   address: {                     
//     city: "Ahmedabad",
//     state: "Gujarat",
//     pincode: 380001
//   },
//   method :function(){
//     return `good morning ${this.name} in your ${this.age}`
     

//   }
// };

// console.log(person.method())


// Q=5

// const student = {
//   name: "ashok khoja",
//   greet: function () {
//     return `Hello my name is ${this.name}`
//   }
// };
// console.log(student.greet())


// Section 2

// Q=1

// const student={
//     name :"Rahul", age :20, city : "Delhi"
// }
// console.log(student)


// Q=2

// const product={
//     name:"ghee",
//     rate:900,
//     availability:"1000 kg"
// }
// console.log(product)


// Q=3

// variables in time in vaste and object in one variabkes and work in all complete

// Q=4

// const student = {
//   name: "Ananya Desai",
//   rollNumber: 104,
//   grade: "10th",
//   isEnrolled: true
// };

// const book = {
//   title: "Atomic Habits",
//   author: "James Clear",
//   pages: 320,
//   isAvailable: true
// };

// console.log(`${student.name} (Roll No: ${student.rollNumber}) borrowed "${book.title}" by ${book.author}.`);


// Q=5

// const car={
//     name:"fortuner",
//     plate_no:5051,
//     cc:2600,
//     driver:"AK",
//     condition:"good"
// }
// console.log(car)


// Section 3

// Q=1

// const student={
//     name:"ashok",
//     age:20,
//     village:"bhojas"
// }
// console.log(student)


// Q=2

// const student=new Object()
// student.name="ashok"
// student.age=20
// student.village="bhojas"
// console.log(student)


// Q=3

// function Car(brand, model) {
//   this.brand = brand;
//   this.model = model;
// }
// const car1 = new Car("Toyota", "Corolla");
// const car2 = new Car("Honda", "Civic");
// console.log(car1); 
// console.log(car2); 


// Q=4


// const employeeLiteral = {
//   id: 101,
//   name: "ashok khoja",
//   role: "Backend Developer",
//   salary: 65000
// };
// function Employee(id, name, role, salary) {
//   this.id = id;
//   this.name = name;
//   this.role = role;
//   this.salary = salary;
// }

// const employeeConstructor = new Employee(101, "ashok khoja", "Backend Developer", 65000);
// console.log("Object Literal:", employeeLiteral);
// console.log("Constructor Function:", employeeConstructor);


// // Q=5
// function Student(name, age, grade) {
//   this.name = name;
//   this.age = age;
//   this.grade = grade;
// }
// const student1 = new Student("ashok", 20, "A");
// const student2 = new Student("mohit", 19, "A+");
// const student3 = new Student("maipal", 21, "B");
// const studentsList = [student1, student2, student3];
// console.log(studentsList);


// Section 4:

// Q=1

// const student={
//     name:"ashok",
//     age:18

// }
// console.log(student.name)


// Q=2


// const student = {
//     "full name": "Rahul Sharma",
//     age: 20
// };
// console.log(student["full name"]); 

// Q=3

// const car={
//     name:"fortuner",
//     model:2027
// }
// const propname="model"

// console.log(car[propname])


// Q=4

// const product={
//     f:"book",
//     s:"ghee",
//     t:"mobile",
//     fo:"oil",
//     fi:"hair"
// }

// console.log(product.f)
// console.log(product["f"])


// Q=5


// const product={
//     f:"book",
//     s:"ghee",
//     t:"mobile",
//     fo:"oil",
//     fi:"hair"
// }

// const p="t";
// console.log(product[p])


// Section 5: 

// Q=1

// const a={
//     name:"ashok",
//     age:18
// }

// console.log(a)
// a.year=2026
// console.log(a)

// Q=2

// const a={
//     name:"ashok",
//     age:18
// }
// a["phone number"]=6355971821

// console.log(a)

// Q=3

// const a={

// }
// a.name="ashok"
// a.age=18
// a.model=2027
// a.cours="js"

// console.log(a)


// Q=4

// const student={
//     name:"ashok",
//     age:18

// }
// student["phone number"]=7232036218

// console.log(student)

// Q=5

// const student={
//     name:"ashok",
//     age:18

// }
// student["phone number"]=7232036218
// student.school="TPS"
// console.log(student)

// Section 6:

// Q=1


// const student={
//     name:"ashok",
//     age:18

// }
// student.age=21

// console.log(student)


// Q=2

// const student={
//     name:"ashok",
//     age:18

// }
// student.age=21
// student["age"]=89
// console.log(student)


// Q=3

// const student={
//     name:"ashok",
//     age:18

// }
// student.age=21
// student.name="rahul"
// console.log(student)

// Q=4

// const student = {
//     name: "Rahul",
//     age: 20 
// };
// console.log("Value:", student.age);                   
// console.log("Data Type:", typeof student.age);      
// student.age = "Twenty"; 
// console.log("Value:", student.age);                   
// console.log("Data Type:", typeof student.age);      


// Q=5

// const student = {
//     name: "Rahul",
//     age: 20,
//     city: "Delhi"
// };
// const newAge = 22;
// const newCity = "Mumbai";
// student.age = newAge;      
// student["city"] = newCity;
// console.log(student)


// Section 7

// Q=1


// const student = {
//     name: "Rahul",
//     age: 20,
//     city: "Delhi"
// };
// delete student.city
// console.log(student)

// Q=2

// const student = {
//     name: "Rahul",
//     age: 20,
    
// };
// delete student.city
// console.log(student)

// Q=3

// const student = {
//     name: "Rahul",
//     age: 20,
//     city: "Delhi",
//     model:2026
// };
// delete student.city
// delete student.model
// console.log(student)


// Q=4

// const student = {
//     name: "Rahul",
//     age: 20,
//     city: "Delhi"
// };

// let givenprop = "age";
// if(givenprop in student){
//     delete student[givenprop]
// }
// console.log(student)


// Q=5

// const student = {
//     name: "Rahul",
//     age: 20,
//     city: "Delhi",
//     model:2026
// };
// delete student.city
// delete student.model
// console.log(student)

// Section 8:

// Q=1

// const a={
//    numbers: [10,20,30,40]
// }
// console.log(a)


// Q=2

// const a={
//     name:"ashok",
//     address:{
//         district:"nagaur",
//         village:"bhojas"
//     }
// }
// console.log(a.address)

// Q=3

// const product={
//     color:{
//         first:"red",
//         second:"yellow",
//         third:"pink"
//     },
//     manufactre:["india",2015]

    
// }
// console.log(product)
// console.log(product.manufactre)


// Q=4

// const student={
//     name:"ashok",
//     age:18,
//     city:"nagaur",
//     fulldeatils: function(){
//         return `HEELO I M ${this.name} I M FROM IN ${this.city}`
//     }

// }
// console.log(student.fulldeatils())


// Q=5

// const a={
//     name:"ashok",
//     age:18,
//     color:["red","black"],
//     address:{
//         city:"nagaur",
//         district:"rajasthan"

//     },

//     full:function(){
//         console.log(`hello i m ${this.name}`)
//         console.group(`HI my fav. color ${this.color[0]}`)
//     }

// }

// console.log(a.full())



// Section 9:

// Q=1

// const mess={
//     mess:"HELLO GOOD MORNING",
//     printmess: function(){
//         console.log("this is a simple in car")
//     }
// }
// console.log(mess.printmess())

// Q=2


// const person = {
//     name: "Rahul",
//     sayHello: function() {
//         console.log(`Hello, my name is ${this.name}`);
//     }
// };
// person.sayHello()

// Q=3

// const student={
//     name:"ashok",
//     age:18,
//     getDetails: function(){
//         console.log(`my name is ${this.name} and my age in ${this.age}`)
//     }

// }
// student.getDetails()

// Q=4

// const student={
//     name:"ashok",
//     marks:45,
//     getDetails: function(){
//         if(this.marks>=40){
//         return (`my name is ${this.name} `)
//         }
//         else{
//             return (`my name is ${this.name} `)

//         }
//     }
// }

// console.log(student.getDetails())


// Q=5

// const person = {
//     firstName: "Ashok",
//     lastName: "Sharma",
//     age: 20,

//     fullName: function() {
//         return this.firstName + " " + this.lastName;
//     },

//     isAdult: function() {
//         return this.age >= 18;
//     }
// };

// console.log(person.fullName());
// console.log(person.isAdult());

// Section 10: 

// Q=1

// let student = {
//     name: "Rahul",
//     age: 20,
//     marks: 85
// };

// for (let key in student) {
//     console.log(key);
// }

// Q=2

// let student = {
//     name: "Rahul",
//     age: 20,
//     marks: 85
// };

// for (let key in student) {
//     console.log(student[key]);
// }

// Q=3

// let student = {
//     name: "Rahul",
//     age: 20,
//     marks: 85
// };

// for (let key in student) {
//     console.log(key + ": " + student[key]);
// }


// Q=4

// let student = {
//     name: "Rahul",
//     age: 20,
//     marks: 85
// };

// let count = 0;

// for (let key in student) {
//     count++;
// }

// console.log(count);

// Q=5

// let student = {
//     name: "Rahul",
//     age: 20,
//     marks: 85,
//     city: "Ahmedabad"
// };

// for (let key in student) {
//     if (typeof student[key] === "number") {
//         console.log(student[key]);
//     }
// }


// section 11

// Q=1

// let student = {
//     name: "Rahul",
//     age: 20,
//     address: {
//         city: "Ahmedabad",
//         pincode: 380001
//     }
// };

// console.log(student);


// Q=2

// let student = {
//     name: "Rahul",
//     address: {
//         city: "Ahmedabad",
//         pincode: 380001
//     }
// };

// console.log(student.address.city);

// Q=3

// let company = {
//     name: "Google",
//     address: {
//         city: "Ahmedabad",
//         country: "India"
//     },
//     employees: ["Rahul", "Amit", "Priya"]
// };

// console.log(company);



// Q=4

// let student = {
//     name: "Rahul",
//     address: {
//         city: "Ahmedabad",
//         pincode: 380001
//     }
// };

// for (let key in student.address) {
//     console.log(key + ": " + student.address[key]);
// }

// Q=5

// let data = {
//     company: {
//         department: {
//             employee: {
//                 name: "Rahul"
//             }
//         }
//     }
// };

// console.log(data.company.department.employee.name);

// Section 12:

// Q=1

// let students = [
//     { name: "Rahul", marks: 80 },
//     { name: "Amit", marks: 90 },
//     { name: "Priya", marks: 85 }
// ];

// console.log(students[0].name);


// Q=2

// let students = [
//     { name: "Rahul", marks: 80 },
//     { name: "Amit", marks: 90 },
//     { name: "Priya", marks: 85 }
// ];

// for (let student of students) {
//     console.log(student.name, student.marks);
// }


// Q=3

// let products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 20000 },
//     { name: "Tablet", price: 15000 }
// ];

// for (let product of products) {
//     console.log(product.name);
// }


// Q=4

// let students = [
//     { name: "Rahul", marks: 80 },
//     { name: "Amit", marks: 95 },
//     { name: "Priya", marks: 85 }
// ];

// let highest = students[0];

// for (let student of students) {
//     if (student.marks > highest.marks) {
//         highest = student;
//     }
// }

// console.log(highest);


// Q=5

// let students = [
//     { name: "Rahul", marks: 80 },
//     { name: "Amit", marks: 90 },
//     { name: "Priya", marks: 85 },
//     { name: "Raj", marks: 70 },
//     { name: "Neha", marks: 95 }
// ];

// let total = 0;

// for (let student of students) {
//     total += student.marks;
// }

// let average = total / students.length;

// console.log(average);


// Section 13

// Q=1

// let student = {
//     name: "Rahul",
//     age: 20,
//     marks: 85
// };

// console.log(student);


// Q=2

// let students = ["Rahul", "Amit", "Priya"];

// console.log(students);

// Q=3

// let book = {
//     title: "JavaScript",
//     author: "John",
//     price: 500
// };

// let books = [
//     "JavaScript",
//     "Python",
//     "HTML"
// ];

// console.log(book);
// console.log(books);


// q=4

// let student = { name: "Rahul" };
// let names = ["Rahul", "Amit"];

// Q=5

// // One employee
// let employee = {
//     name: "Rahul",
//     salary: 30000
// };

// // Multiple employees
// let employees = [
//     { name: "Rahul", salary: 30000 },
//     { name: "Amit", salary: 40000 }
// ];


// Section 14

// Q=1

// let student = {
//     name: "Rahul",
//     age: 20
// };

// console.log("age" in student);

// Q=2

// let student = {
//     name: "Rahul",
//     age: 20,
//     marks: 85
// };

// console.log(Object.keys(student));

// Q=3

// let student = {
//     name: "Rahul",
//     age: 20,
//     marks: 85
// };

// console.log(Object.values(student));
// console.log(Object.entries(student));


// Q=4

// let student = {
//     name: "Rahul",
//     age: 20
// };

// if ("marks" in student) {
//     console.log(student.marks);
// } else {
//     console.log("Not found");
// }


// Q=5

// let student = {
//     name: "Rahul",
//     age: 20,
//     marks: 85
// };

// let count = Object.keys(student).length;

// console.log(count);


// section 15

// Q=1

// let student = {
//     name: "Rahul",
//     scores: [80, 90, 85],

//     getTotal: function() {
//         let total = 0;

//         for (let score of this.scores) {
//             total += score;
//         }

//         return total;
//     }
// };

// console.log(student.getTotal());


// Q=2

// let student = {
//     scores: [80, 90, 85, 95],

//     getAverage: function() {
//         let total = 0;

//         for (let score of this.scores) {
//             total += score;
//         }

//         return total / this.scores.length;
//     }
// };

// console.log(student.getAverage());


// Q=3
// let student = {
//     scores: [80, 90, 85],

//     getResult: function() {
//         let total = 0;

//         for (let score of this.scores) {
//             total += score;
//         }

//         let average = total / this.scores.length;

//         return {
//             total: total,
//             average: average
//         };
//     }
// };

// console.log(student.getResult());


// Q=4

// let student = {
//     scores: [80, 95, 85, 70],

//     getHighest: function() {
//         let highest = this.scores[0];

//         for (let score of this.scores) {
//             if (score > highest) {
//                 highest = score;
//             }
//         }

//         return highest;
//     }
// };

// console.log(student.getHighest());

// Q=5

// let student = {
//     name: "Rahul",
//     scores: [80, 90, 85],

//     getAverage: function() {
//         let total = 0;

//         for (let score of this.scores) {
//             total += score;
//         }

//         return total / this.scores.length;
//     },

//     getGrade: function() {
//         let average = this.getAverage();

//         if (average >= 80) {
//             return "A";
//         } else if (average >= 60) {
//             return "B";
//         } else {
//             return "C";
//         }
//     }
// };

// console.log(student.getAverage());
// console.log(student.getGrade());


// Section 16

// Q=1

// let key = "name";

// let student = {
//     name: "Rahul"
// };

// console.log(student[key]);

// Q=2

// let student = {
//     "full name": "Rahul Sharma"
// };

// console.log(student["full name"]);

// Q=3

// let obj = {
//     10: "Ten",
//     2: "Two",
//     name: "Rahul"
// };

// console.log(Object.keys(obj));


// Q=4

// let student = {
//     name: "Rahul",

//     getName: function() {
//         return this.name;
//     }
// };

// console.log(student.getName());


// Q=5


// let student = {
//     name: "Rahul",
//     age: 20
// };

// console.log(student[name]);

// student.marks = 90;

// for (let key in student) {
//     console.log(student.key);
// }