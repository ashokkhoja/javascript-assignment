// 1 array Destructuring

// Q=1

// Array destructuring is a feature in JavaScript that allows us to extract values from an array and store them in separate variables easily.


// Q=2

// let employee = ["Riya", 25, "Developer"];
// let [name, age, role] = employee;
// console.log(name);
// console.log(age);
// console.log(role);  "riya",25,"developer"

// Q=3

// let colors = ["Red", "Green", "Blue"];
// let [first, second, third] = colors;
// console.log(first, second, third);

// Q=4

// let product=["ghee",700,3]
// let [f1,f2,f3]=product
// console.log(f1,f2,f3)

// Q=5

// let lang=["hindi","marvadi","gujrati","english","marathi"]
// let[first, ,second, ,five]=lang
// console.log(first,second,five)

// Q=6/

// let employee = ["Karan", "IT", 25000, "Ahmedabad"];
// let[f1,f2,f3,f4]=employee
// console.log(f1,f2,f3,f4)


// Q=7

// let book=["rich man","ashok khoja",880,2027]
// let[n1,n2,n3,n4]=book
// console.log(n1,n2,n3,n4)


// 2. Skip Values in Array Destructuring


// Q=1

// this value in skip in array object


// Q=2

// let numbers = [10, 20, 30, 40, 50];

// let [first, , third, , fifth] = numbers;

// console.log(first);
// console.log(third);
// console.log(fifth);  10,30,50


// Q=3

// let fruits = ["Apple", "Mango", "Orange"];

// let [first, ,third] = fruits;

// console.log(first);
// console.log(third);


// Q=4

// let subjects = ["Maths", "Science", "English", "Computer", "Physics"];

// let[f1, , ,f4]=subjects
// console.log(f1,f4)


// Q=5

// let person=["ashok khoja",18,"male","nagaur","good"]
// let[f1, , ,f4,f5]=person
// console.log(f1,f4,f5)


// Q=6

// let details = ["Laptop", 45000, "Dell", 2, "Electronics"];

// let[f1,f2,f3]=details
// console.log(f1,f2,f3)


// Q=7

// let days=["sun","mon","tue","wed","thr","fri","sat"]
// let[s1, ,s3, ,s5, ,s7]=days
// console.log(s1,s3,s5,s7)


// 3. Default Values in Array Destructuring

// Q=1

// Default values in array destructuring let you assign a fallback value to a variable when the corresponding item in an array is missing or strictly undefined.


// Q=2

// let employee = ["Amit"];

// let [name, department = "IT"] = employee;

// console.log(name);
// console.log(department); amit it


// Q=3

// let product = ["Mobile"];

// let [name, price = 15000] = product;

// console.log(name);
// console.log(price);

// Q=4

// let person=["ashok"]
// let[name,age=20,city="surat"]=person
// console.log(name,age,city)

// Q=5

// let laptop = ["HP", 55000];
// let[brand,price,RAM="8gb",storage="512gb"]=laptop
// console.log(brand,price,RAM,storage)

// Q=6

// let data = ["JavaScript", undefined, null];

// let [language, version = "ES6", category = "Programming"] = data;

// console.log(language);
// console.log(version);
// console.log(category);

// Q=7

// let student=["ashok",99]
// let[name,marks,grade="Not Assigned"]=student
// console.log(name,marks,grade)


// 4. Swap Variables Using Destructuring

// Q=1

// variable swapping in value in change and x=yield,y=x in say variable swapping.

// Q=2

// let x = 50;
// let y = 100;

// [x, y] = [y, x];

// console.log(x);
// console.log(y); 100,50

// Q=3

// let a = 15;
// let b = 25;

// [a, b] = [b,a];

// console.log(a, b);


// Q=4

// let firstName="ashok"
// let lastName="hindu";
// [firstName, lastName]=[lastName, firstName];
// console.log(firstName,lastName);

// Q=5

// let a = 10;
// let b = 20;
// let c = 30;

// [a,b,c]=[b,c,a]=[c,a,b]
// console.log(a,b,c)


// Q=6

// let x = 5;
// let y = 10;
// let z = 15;

// [x,z]=[z,x]
// console.log(x,y,z)


// Q=7

// let p1=1
// let p2=2
// let p3=3;

// [p1,p2,p3]=[p2,p3,p1]=[p3,p1,p2]
// console.log(p1,p2,p3)


// 5. Rest Operator (...) in Array Destructuring

// Q=1

// in rest operator in all last in remain element in collect


// Q=2

// let numbers = [5, 10, 15, 20, 25];

// let [first, second, ...remaining] = numbers;

// console.log(first);
// console.log(second);
// console.log(remaining);  5,10,[15,20,25]

// Q=3

// let subjects = ["Maths", "English", "Science", "Computer"];

// let [first,...remaining ]= subjects;
// console.log(first);
// console.log(remaining);

// Q=4

// let city=["nagaur","jaipur","bikaner","ladnu","didwana"]
// let[first,second,...remaining]=city
// console.log(first,second,remaining)

// Q=5

// let marks = [85, 90, 78, 92, 88, 95];

// let[first,...remain]=marks
// console.log(first,remain)

// Q=6

// let student=["ashok","pradeep","ravi","madan","abhi","laxman","sukhdev"]
// let[f1,f2,f3,...remain]=student
// console.log(f1,f2,f3,remain)


// Q=7

// let products = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];
// let[mainProduct,secondaryProduct,...otherProducts]=products
// console.log(mainProduct,secondaryProduct,otherProducts)


// 6 Object Destructuring

// Q=1

// object in one variable and any valuese in store in say object destructuring


// Q=2

// let car = {
//     brand: "Toyota",
//     model: "Fortuner",
//     year: 2024
// };

// let { brand, model, year } = car;

// console.log(brand);
// console.log(model);            Toyota
//                                 Fortuner
//                                2024
// console.log(year);



// Q=3

// let employee = {
//     name: "Rohan",
//     salary: 35000,
//     department: "Sales"
// };

// let { name, salary, department } = employee;

// console.log(name, salary, department);


// Q=4

// let mobile={
//     brand:"vivo",
//     model:"y21",
//     price:18000,
//     color:"red"
// }
// let{brand,model,price,color}=mobile
// console.log(brand,model,price,color)


// Q=5

// let person = {
//     name: "Neha",
//     age: 22,
//     city: "Vadodara",
//     profession: "Designer",
//     country: "India"
// };

// let{name,city}=person
// console.log(name,city)


// Q=6

// let course = {
//     courseName: "Full Stack Development",
//     duration: "6 Months",
//     fees: 30000,
//     mode: "Online"
// };

// let{courseName,fees,mode}=course
// console.log(courseName,fees,mode)

// Q=7


// let movie={
//     name:"ashok",
//     director:"ak sir",
//     rating:4.5,
//     releaseYear:2026
// }

// let{name,director,rating,releaseYear}=movie
// console.log(name,director,rating,releaseYear)


// 7. Rename Variables in Object Destructuring

// Q=1

// object name in re decelare in in say rename variables in object destructuring


// Q=2

// let user = {
//     name: "Dhruv",
//     age: 24
// };
// let { name: userName, age: userAge } = user;
// console.log(userName);
// console.log(userAge);   Dhruv 24

// Q=3

// let product = {
//     name: "Keyboard",
//     price: 1200
// };

// let { name: productName, price } = product;

// console.log(productName);
// console.log(price);


// Q=4

// let customer = {
//     name: "Priya",
//     city: "Rajkot",
//     age: 25
// };
// let{name:customerName,city:customerCity}=customer
// console.log(customerName,customerCity)


// Q=5

// let teacher={
//     name:"ashok khoja",
//     subject:"hindi",
//     experience:5
// }
// let{name:teacherName,subject:subjectName,experience:yearOfExperience}=teacher
// console.log(teacherName,subjectName,yearOfExperience)


// Q=6

// let laptop = {
//     brand: "Lenovo",
//     price: 65000,
//     processor: "Intel i7",
//     ram: "16GB"
// };
// let{brand:laptopBrand,price:laptopPrice,processor:cpu,ram:memory}=laptop
// console.log(laptopBrand,laptopPrice,cpu,memory)

// Q=7

// let student = {
//   name: "Aarav",
//   branch: "Computer Science"
// };
// let teacher = {
//   name: "Mr. Mehta",
//   subject: "JavaScript"
// };
// let { name: studentName } = student;
// let { name: teacherName } = teacher;

// console.log("Student Name:", studentName);
// console.log("Teacher Name:", teacherName);


// 8. Default Values in Object Destructuring

// Q=1

// default values in one value in variables in assign and let object in value in store 


// Q=2

// let employee = {
//     name: "Kunal"
// };

// let { name, salary = 25000 } = employee;

// console.log(name);
// console.log(salary);  kunal.25000


// Q=3

// let user = {
//     username: "admin"
// };

// let { username, role = "admin" } = user;

// console.log(username);
// console.log(role);


// Q=4

// let student={
//     name:"ashok",
//     branch:2027
// }
// let{name,branch,sem=3}=student
// console.log(name,branch,sem)


// Q=5

// let order = {
//     product: "Headphones",
//     quantity: 2
// };
// let{product,quantity,deliverystatus="pending"}=order
// console.log(product,quantity,deliverystatus)


// Q=6

// let user = {
//     name: "Aarav",
//     city: null
// };

// let { name, city = "Ahmedabad", country = "India" } = user;
// console.log(name);
// console.log(city);
// console.log(country);

// because in null in before in defined


// Q=7

// let event={
//     eventname:"aadhar-seva",
//     location:"kalol"
// }
// let{eventname,location,date=25,organizer="Not Announced"}=event
// console.log(eventname,location,date,organizer)


// 9. Nested Object Destructuring

// Q=1

// one object and one inner object in

// Q=2

// let employee = {
//     name: "Mehul",
//     address: {
//         city: "Surat",
//         state: "Gujarat"
//     }
// };

// let { address: { city, state } } = employee;

// console.log(city);
// console.log(state);Surat
//                     Gujarat


// Q=3

// let company = {
//     name: "Tech Solutions",
//     location: {
//         city: "Pune",
//         country: "India"
//     }
// };

// let { location: {city} } = company;

// console.log(city);


// Q=4

// let employee = {
//     name: "Ravi",
//     address: {
//         street: "MG Road",
//         city: "Ahmedabad"
//     }
// };

// let{address:{street,city}}=employee
// console.log(street,city)


// Q=5
// let school = {
//     schoolName: "ABC School",
//     principal: {
//         name: "Raj Sharma",
//         experience: 15
//     },
//     location: {
//         city: "Ahmedabad",
//         state: "Gujarat"
//     }
// };

// let {
//     principal: { name },
//     location: { city }
// } = school;

// console.log(name);
// console.log(city);


// Q=6

// let product = {
//     name: "Smart TV",
//     specifications: {
//         screen: "55 inches",
//         resolution: "4K",
//         connectivity: {
//             wifi: true,
//             bluetooth: true
//         }
//     }
// };

// let {
//     name,
//     specifications: {
//         screen,
//         resolution,
//         connectivity: { wifi, bluetooth }
//     }
// } = product;

// console.log(name);
// console.log(screen);
// console.log(resolution);
// console.log(wifi);
// console.log(bluetooth);


// Q=7

// let college = {
//     collegeName: "ABC College",
//     department: {
//         departmentName: "Computer Science",
//         hod: "Rahul Sharma"
//     },
//     contact: {
//         email: "abc@gmail.com",
//         phone: 9876543210
//     }
// };

// let {
//     collegeName,
//     department: { departmentName, hod },
//     contact: { email, phone }
// } = college;

// console.log(collegeName);
// console.log(departmentName);
// console.log(hod);
// console.log(email);
// console.log(phone);


// 10. Destructuring in Function Parameters

// Q=1

// Parameter destructuring is a feature of JavaScript that allows us to extract properties from an object directly inside the function parameters.


// Q=2

// function display({ name, city }) {
//     console.log(`${name} lives in ${city}`);
// }

// display({
//     name: "Ishita",
//     city: "Mumbai"
// });



// Q=3

// function showProduct({ name, price }) {
//     console.log(name);
//     console.log(price);
// }

// showProduct({
//     name: "Laptop",
//     price: 50000
// });


// Q=4

// function showEmployee({ name, department, salary }) {
//     console.log(name);
//     console.log(department);
//     console.log(salary);
// }

// showEmployee({
//     name: "Ashok",
//     department: "IT",
//     salary: 30000
// });


// Q=5

// function displayBook({ title, author, price }) {
//     console.log("Title:", title);
//     console.log("Author:", author);
//     console.log("Price:", price);
// }

// displayBook({
//     title: "JavaScript Basics",
//     author: "Rahul",
//     price: 450
// });


// Q=6

// function calculateBill({ price, quantity, discount }) {
//     let total = price * quantity;
//     let finalBill = total - discount;

//     console.log(finalBill);
// }

// calculateBill({
//     price: 500,
//     quantity: 3,
//     discount: 200
// });


// Q=7

// function displayStudent({
//     name,
//     branch,
//     address: { city, state }
// }) {
//     console.log("Name:", name);
//     console.log("Branch:", branch);
//     console.log("City:", city);
//     console.log("State:", state);
// }

// displayStudent({
//     name: "Ashok",
//     branch: "Computer Science",
//     address: {
//         city: "Ahmedabad",
//         state: "Gujarat"
//     }
// });