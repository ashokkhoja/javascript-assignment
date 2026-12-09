// Section 1

// Q=1

// let score = 85;
// let newScore = score;
// newScore = 95;
// console.log(score);
// console.log(newScore);

// Q=2

// let student = { name: "Chetan", age: 21 };
// let temp = student;
// temp.name = "Rahul";
// console.log(student);
// console.log(temp);

// Q=3

// let marks = [70, 80, 90];
// let copyMarks = marks;
// copyMarks.push(95);
// console.log(marks);
// console.log(copyMarks);

// Q=4

// let city = "Pune";
// let newCity = city;
// newCity = "Mumbai";
// console.log(city);
// console.log(newCity);

// Q=5

// var a = 40;
// var b = a;
// b = 60;
// console.log(a);
// console.log(b);  40,60

// Q=6

// var obj1 = { name: "Priya" };
// var obj2 = obj1;
// obj2.name = "Sneha";
// console.log(obj1.name);    Sneha

// Q=7

// Value Datatype (Primitive): Stores the actual value directly in memory (Stack). When you copy or assign it to another variable, a completely new, independent copy of the value is created. Changing one variable does not affect the other.

// Reference Datatype (Non-Primitive): Stores a reference (memory address) to where the actual object or array is kept in memory (Heap). When you copy or assign it, only the memory address is copied, not the data itself. Both variables point to the exact same place in memory, so changing one affects bot


// Section 2:
// Q=1

// function updateNumber(num) {
//     num = 100;
// }
// let number = 50;
// updateNumber(number);
// console.log(number);

// Q=2

// function updateStudent(student) {
//     student.marks = 95;
// }
// let student = {
//     name: "Ashok",
//     marks: 80
// };
// updateStudent(student);
// console.log(student);

// Q=3

// function addElement(arr) {
//     arr.push("JavaScript");
// }
// let languages = ["Python", "C"];
// addElement(languages);
// console.log(languages);

// Q=4

// function updateObject(obj) {
//     obj = {
//         name: "Rahul",
//         age: 25
//     };
// }
// let student = {
//     name: "Ashok",
//     age: 20
// };
// updateObject(student);
// console.log(student);

// Q=5

// function change(x) {
//     x = 200;
// }
// var num = 50;
// change(num);
// console.log(num);

// Q=6

// function update(obj) {
//     obj.city = "Delhi";
// }
// var person = { city: "Jaipur" };
// update(person);
// console.log(person.city);

// Q=7

// Call by Value: Function ko argument ki value ki copy milti hai. Parameter change karne se original variable change nahi hota.
// Call by Sharing: Objects ke case mein reference ki value copy hoti hai. Original aur parameter same object ko refer karte hain

// Section 3

// Q=1

// let user = {
//     name: "Meera"
// };
// user.name = "Ananya";
// console.log(user);

// Q=2

// let colors = ["Red", "Blue"];
// colors.push("Green");
// console.log(colors);

// Q=3

// let student = {
//     name: "Ashok",
//     marks: 80
// };
// Object.freeze(student);
// student.marks = 95;
// student.city = "Ahmedabad";
// console.log(student);

// Q=4

// let numbers = [10, 20, 30];
// Object.freeze(numbers);
// numbers.push(40);
// numbers[0] = 100;
// console.log(numbers);

// Q=5

// var str = "Hello";
// str[0] = "h";
// console.log(str);

// Q=6

// var book = { title: "JS" };
// Object.freeze(book);
// book.title = "JavaScript";
// book.pages = 300;
// console.log(book);

// Q=7

// let user = { name: "Meera" };
// Object.freeze(user);
// user.name = "Ananya";
// console.log(user);

// Section 4

// Q=1

// let student = {
//     name: "Ashok",
//     age: 20,
//     marks: 90
// };
// console.log(Object.keys(student));

// Q=2

// let student = {
//     name: "Ashok",
//     age: 20,
//     marks: 90
// };

// console.log(Object.values(student));

// Q=3

// let student = {
//     name: "Ashok",
//     age: 20,
//     marks: 90
// };
// let data = Object.entries(student);

// for (let item of data) {
//     console.log(item);
// }

// Q=4

// let obj1 = {
//     name: "Ashok"
// };
// let obj2 = {
//     age: 20
// };
// let result = Object.assign({}, obj1, obj2);
// console.log(result);

// Q=5

// var car = {
//     brand: "Tata",
//     model: "Nexon",
//     info: function() {
//         console.log(this.brand + " " + this.model);
//     }
// };
// car.info();

// Q=6

// var user = {
//     name: "Rohan",
//     age: 22
// };
// console.log("name" in user);
// console.log("city" in user);

// Q=7

// let person = {
//     name: "Ashok",
//     greet: function() {
//         console.log("Hello " + this.name);
//     }
// };
// person.greet();

// Section 5

// Q=1

// let s1 = {
//     name: "Ashok",
//     marks: 80
// };
// let s2 = Object.assign({}, s1);
// s2.marks = 95;
// console.log(s1);
// console.log(s2);

// Q=2

// let student1 = {
//     name: "Meera",
//     marks: 90
// };
// let student2 = { ...student1 };
// student2.name = "Ananya";
// console.log(student1);
// console.log(student2);

// Q=3

// let arr1 = [10, 20, 30];
// let arr2 = arr1.slice();
// arr2.push(40);
// console.log(arr1);
// console.log(arr2);

// Q=4

// let a = [10, 20, 30];
// let b = [...a];
// b[0] = 100;
// console.log(a);
// console.log(b);

// Q=5

// var obj1 = { x: 10 };
// var obj2 = Object.assign({}, obj1);

// obj2.x = 20;

// console.log(obj1.x);
// console.log(obj2.x);

// Q=6

// var a = [1, 2, 3];
// var b = [...a];
// b.push(4);
// console.log(a);
// console.log(b);

// Q=7

// Method	Meaning
// =	Same object ka reference copy hota hai
// Object.assign()	New shallow copy banata hai
// Spread {...obj}	New shallow object copy banata hai
// Spread [...arr]	New shallow array copy banata hai

// Section 6

// Q=1

// let student = {
//     name: "Ashok",
//     age: 20,
//     city: "Ahmedabad"
// };
// let str = JSON.stringify(student);
// console.log(str);


// Q=2

// let str = '{"name":"Ashok","age":20,"city":"Ahmedabad"}';
// let obj = JSON.parse(str);
// console.log(obj.name);

// Q=3

// let student = {
//     name: "Meera",
//     marks: 80
// };
// let str = JSON.stringify(student);
// let obj = JSON.parse(str);
// obj.marks = 95;
// console.log(student);
// console.log(obj);

// Q=4

// let jsonStr = '{"name":"Ravi","marks":85}';
// let obj = JSON.parse(jsonStr);
// console.log(obj.marks);

// Q=5

// var student = { name: "Sneha", marks: 91 };
// var str = JSON.stringify(student);
// console.log(str);

// Q=6

// var jsonStr = '{"name":"Ravi","age":23}';
// var obj = JSON.parse(jsonStr);
// console.log(obj.name);

// Q=7

// JavaScript Object	JSON
// JavaScript ka data structure	Data exchange format
// Functions contain kar sakta hai	Functions support nahi karta
// Keys quotes ke bina bhi ho sakti hain	Keys double quotes mein honi chahiye
// undefined values possible hain	undefined supported nahi hai
// Direct JS mein use hota hai	APIs/data transfer mein common hai


// Section 7

// Q=1

// let obj = {
//     name: "Ashok",
//     address: {
//         city: "Ahmedabad",
//         state: "Gujarat"
//     }
// };
// let copy = JSON.parse(JSON.stringify(obj));
// copy.address.city = "Jaipur";
// console.log(obj);


// Q=2

// let obj = {
//     fruits: ["Apple", "Banana"]
// };
// let copy = Object.assign({}, obj);
// copy.fruits.push("Mango");
// console.log(obj);

// Q=3
// let obj = {
//     address: {
//         city: "Ahmedabad"
//     }
// };
// let shallow = Object.assign({}, obj);
// let deep = JSON.parse(JSON.stringify(obj));
// shallow.address.city = "Jaipur";
// console.log("After shallow:", obj.address.city);
// deep.address.city = "Mumbai";
// console.log("After deep:", obj.address.city);


// Q=4

// let obj = {
//     name: "Ashok",
//     address: {
//         city: "Ahmedabad",
//         state: "Gujarat"
//     }
// };
// let shallow = Object.assign({}, obj);
// let deep = JSON.parse(JSON.stringify(obj));
// shallow.address.city = "Jaipur";
// deep.address.state = "Rajasthan";
// console.log("Original:", obj);
// console.log("Shallow Copy:", shallow);
// console.log("Deep Copy:", deep);


// Q=5

// var original = { name: "Priya", address: { city: "Surat" } };
// var shallow = Object.assign({}, original);
// shallow.address.city = "Ahmedabad";
// console.log(original.address.city);   ahmedhabad


// Q=6

// var original = { name: "Priya", address: { city: "Surat" } };
// var deep = JSON.parse(JSON.stringify(original));
// deep.address.city = "Rajkot";
// console.log(original.address.city); surat

// Q=7

// 1. Shallow Copy vs. Deep CopyFeatureShallow Copy (Object.assign(), spread operator ..., slice())Deep Copy (JSON.parse(JSON.stringify()), structuredClone)What it copiesCopies only the top-level properties. If a property is a reference (like an object or array), it copies the memory reference, not the actual nested data.Recursively copies all levels—every nested object and array is completely duplicated into new memory locations.IndependenceTop-level primitive values are independent. However, nested objects/arrays are shared between the original and the copy.The copy is 100% independent of the original. Changing nested data in the copy has zero effect on the original.PerformanceFaster and uses less memory.Slower and consumes more memory because it duplicates everything recursively.

// Section 8:

// Q=1

// let student = {
//     name: "Ashok",
//     address: {
//         city: "Ahmedabad",
//         pincode: 382001
//     }
// };
// console.log(student.address.city);

// Q=2

// let students = [
//     { name: "Aman", marks: 80 },
//     { name: "Rahul", marks: 90 },
//     { name: "Mohan", marks: 75 }
// ];
// console.log(students[1].name);

// Q=3

// let students = [
//     { name: "Aman", marks: 80 },
//     { name: "Rahul", marks: 90 },
//     { name: "Mohan", marks: 75 }
// ];
// students.push({ name: "Ashok", marks: 85 });
// students[0].marks = 95;
// console.log(students);

// Q=4

// let batch = {
//     batchName: "CG1",
//     students: [
//         { name: "Aman", marks: 80 },
//         { name: "Rahul", marks: 90 },
//         { name: "Mohan", marks: 75 }
//     ]
// };

// console.log(batch.students[0].name);


// Q=5

// var student = {
//     name: "Rohan",
//     address: { city: "Pune", pincode: 411001 }
// };
// console.log(student.address.city);
// student.address.city = "Mumbai";
// console.log(student.address.city);  pune mumbai

// Q=6
// var students = [
//     { name: "Meera", marks: 88 },
//     { name: "Kabir", marks: 76 }
// ];
// students.push({ name: "Ananya", marks: 92 });
// console.log(students[2].name);    ananya


// Q=7
// A nested object is an object that contains another object as the value of one of its properties. This allows you to group related hierarchical data together instead of keeping everything flat.


// Section 8

// a. Nested Objects
// Q=1

// var book = {
//   title: "JavaScript: The Good Parts",
//   publisher: {
//     name: "O'Reilly Media",
//     year: 2008
//   }
// };

// console.log(book.publisher.name); 

// Q=2

// var order = {
//     orderId: 101,
//     customer: {
//         name: "Kabir",
//         address: {
//             city: "Pune",
//             pincode: 411001
//         }
//     }
// };
// order.customer.address.city = "Hyderabad";
// order.customer.address.landmark = "Near Central Mall";
// console.log(order);

// Q=3

// var hotel = {
//     name: "Sea View",
//     location: {
//         city: "Goa",
//         pincode: 403001,
//         state: "Goa"
//     }
// };
// delete hotel.location.pincode;
// console.log(hotel);

// Q=4

// var movie = {
//     title: "Inception",
//     details: {
//         director: "Nolan",
//         year: 2010
//     }
// };
// movie.details.year = 2010;
// movie.details.rating = 8.8;
// console.log(movie.details);

// Q=5
// var product = {
//     id: 501,
//     info: {
//         brand: "Sony",
//         price: 45000
//     }
// };
// delete product.info.price;
// console.log(product.info.brand);
// console.log(product.info.price);   sony undefined


// b. Arrays of Objects

// Q=1


// var books = [
//   { title: "Atomic Habits", price: 400 },
//   { title: "Deep Work", price: 350 },
//   { title: "The Alchemist", price: 299 },
//   { title: "Rich Dad Poor Dad", price: 450 }
// ];
// console.log(books[2].title); 

// Q=2

// var products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 20000 },
//     { name: "Tablet", price: 15000 }
// ];
// products.push({ name: "Smartwatch", price: 5000 });
// products[0].price = 55000;
// console.log(products);


// Q=3

// var movies = [
//     { title: "Interstellar", rating: 8.6 },
//     { title: "Inception", rating: 8.8 },
//     { title: "Tenet", rating: 7.5 },
//     { title: "Dunkirk", rating: 7.8 },
//     { title: "Gravity", rating: 8.7 }
// ];
// var topMovies = movies.filter(function(movie) {
//     return movie.rating >= 8;
// });
// topMovies.sort(function(a, b) {
//     return b.rating - a.rating;
// });
// console.log(topMovies);

// Q=4

// var cars = [
//     { brand: "Hyundai", price: 900000 },
//     { brand: "Tata", price: 750000 },
//     { brand: "Honda", price: 1100000 },
//     { brand: "Maruti", price: 650000 }
// ];
// cars.sort(function(a, b) {
//     return a.price - b.price;
// });
// console.log(cars);

// Q=5

// var courses = [
//     { name: "HTML", fees: 3000 },
//     { name: "CSS", fees: 2500 },
//     { name: "JavaScript", fees: 5000 },
//     { name: "React", fees: 7000 }
// ];
// var totalFees = 0;
// for (var i = 0; i < courses.length; i++) {
//     totalFees += courses[i].fees;
// }
// var averageFee = totalFees / courses.length;
// console.log("Total Fees: " + totalFees);     // Output: 17500
// console.log("Average Fee: " + averageFee);   // Output: 4375


// Q=6

// var books = [
//     { title: "Atomic Habits", price: 400 },
//     { title: "Deep Work", price: 350 }
// ];
// books.push({ title: "Ikigai", price: 300 });
// books[0].price = 450;
// console.log(books[2].title);
// console.log(books[0].price); Ikigai 450

// Q=7

// var orders = [
//     { id: 1, amount: 1500 },
//     { id: 2, amount: 2200 },
//     { id: 3, amount: 1800 }
// ];
// var result = [];
// for (var i = 0; i < orders.length; i++) {
//     if (orders[i].amount > 1600) {
//         result.push(orders[i]);
//     }
// }
// console.log(result.length);       2

// c. Objects Inside Objects and Arrays

// Q=1

// var library = {
//     name: "City Library",
//     books: [
//         { title: "Python", author: "Rahul" },
//         { title: "JavaScript", author: "Amit" },
//         { title: "Java", author: "Ravi" }
//     ]
// };
// console.log(library.books[1].author);

// Q=2

// var store = {
//     name: "Tech World",
//     customers: [
//         { name: "Ravi", city: "Delhi" },
//         { name: "Sneha", city: "Jaipur" },
//         { name: "Harsh", city: "Mumbai" }
//     ]
// };
// console.log(store.customers[1].city);


// Q=3
// var shop = {
//     shopName: "Gadget Hub",
//     items: [
//         { name: "Mouse", price: 800 },
//         { name: "Keyboard", price: 1500 },
//         { name: "Monitor", price: 12000 }
//     ]
// };
// shop.items[1].price = 2000;
// console.log(shop.items);

// Q=4
// var college = {
//     name: "Code Institute",
//     batches: [
//         { id: "A1", strength: 30 },
//         { id: "B1", strength: 25 }
//     ]
// };
// college.batches[1].strength = 28;
// console.log(college.batches[1].id);
// console.log(college.batches[1].strength);  B1 28


// Q=5

// var platform = {
//     name: "LearnHub",
//     courses: [
//         { title: "Python", duration: 40 },
//         { title: "Java", duration: 50 },
//         { title: "C++", duration: 45 }
//     ]
// };
// var total = 0;
// for (var i = 0; i < platform.courses.length; i++) {
//     total += platform.courses[i].duration;
// }
// console.log(total);    135


// Q=6

// var products = [
//     { name: "Headphones", price: 2500 },
//     { name: "Smartwatch", price: 8000 },
//     { name: "Speaker", price: 3500 },
//     { name: "Camera", price: 22000 },
//     { name: "Powerbank", price: 1500 }
// ];
// var result = products
//     .filter(function (p) {
//         return p.price < 20000;
//     })
//     .sort(function (a, b) {
//         return a.price - b.price;
//     });
// console.log(result);


// Q=7

// var movies = [
//     { title: "Avatar", rating: 7.8 },
//     { title: "Endgame", rating: 8.4 },
//     { title: "Joker", rating: 8.4 },
//     { title: "Tenet", rating: 7.4 },
//     { title: "Dune", rating: 8.0 }
// ];
// movies.sort(function (a, b) {
//     return b.rating - a.rating;
// });
// var result = movies
//     .filter(function (m) {
//         return m.rating >= 8;
//     })
//     .map(function (m) {
//         return m.title;
//     });
// console.log(movies);
// console.log(result);