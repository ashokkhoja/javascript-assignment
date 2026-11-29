// push
// Q1
//  let colurs=["red","green","pink"];
//  colurs.push("white","black")
//  console.log(colurs)


// Q2
//  let number=new Array()
//  number.push(5)
//  number.push(10)
//  number.push(15)

//  console.log(number)

// Q3
//  let jeometry=["Pen", "Book"];
//  jeometry.push("Eraser","Scale")
//  console.log(jeometry)


// Q4
// the push() method add the element at the end of the array



// Q5
//  yes push change the original array and modefiey the original array

//  pop

// Q1
//  let number=[1,3,3,5,56,]
//  number.pop()
//  console.log(number)

// Q2
//  let color=["Red", "Blue", "Green"];
//  console.log(color.pop())
//  console.log(color)


// Q3
//  let numbers=[100, 200, 300, 400];
//  let deleted=numbers.pop()
//  console.log(numbers)
//  console.log(`the deleted number is ${deleted}`)


// Q4
// pop() delete the last element of the an array.


// Q5
//  let arr=[]
//  arr.pop()
//  console.log(arr)

// it return tha an empty array


//  unshift

// Q1
//  let subjects=["CSS", "JavaScript"]
//  subjects.unshift("html")
//  console.log(subjects)


// Q2
//  let num=[20, 30];
//  num.unshift(5,10)
//  console.log(num)


// Q3
//  let city=[]
//  city.unshift("mumbai","ahemdabad","jaipur")
//  console.log(city)


// Q4
// unshift() adds one or more new elements at the beginning (starting position) of an array.


// Q5
// Yes! unshift() can add multiple elements at the same time at the beginning of an array.

//  shift

// Q1

// let city=["sanchore","mumbai","jaipur","ahemdabad"]
// console.log(city.shift())
// console.log(city)


// Q2
// let arr=[10, 20, 30, 40];
// arr.shift()
// arr.shift()
// console.log(arr)

// Q3
// let fruits=["Apple", "Banana", "Mango"];
// let deleted=fruits.shift()
// console.log(fruits)
// console.log(deleted)


// Q4
// shift() → Remove from starting (left).
// pop() → Remove from ending (right).

// Q5
// What does shift() return?


// indexof

// Q1
// let fruits=["Apple", "Banana", "Mango","cherry","banana","lichhi"];
// console.log(fruits.indexOf("Apple"))
// console.log(fruits.indexOf("apple"))
// console.log(fruits.indexOf("lichhi"))


// Q2
// let alpha=["A", "B", "C", "B", "D"];
// console.log(alpha.indexOf("B"))

// Q3
// let studentss=["praveen","ashok","yuvraj","rohan","jitesh"];
// console.log(studentss.indexOf("ashok"))


// Q4
// indexOf() returns -1 if the specified element is not found in an array.


// Q5
// indexOf() returns the index of the first occurrence of the element, even if it appears multiple times in an array.

//  lastindexof


//  Q1
//  let num=[1,2,3,4,5,5,5,3];
//  console.log(num.lastIndexOf(5))
//  console.log(num.lastIndexOf(3))


//  Q2
//  let alphs=["X", "Y", "Z", "Y", "X"];
//  console.log(alphs.lastIndexOf("Y"))
//  console.log(alphs.lastIndexOf("X"))


//  Q3
//  let num1=[1,2,3,4,5,5,5,3];
//  console.log(num1.lastIndexOf(5))
//  console.log(num1.lastIndexOf(3))

//  Q4
//  indexOf() returns the index of the first occurrence of an element.
//  lastIndexOf() returns the index of the last occurrence of an element.


// Q5
//  You would prefer lastIndexOf() when you want to find the last occurrence of an element in an array, especially when the element appears multiple times.



// includes


// Q1
// let names=["praveen","rphan","ramesh","chintu"]
// console.log(names.includes("praveen"))
// console.log(names.includes("Praveen"))

// Q2
// let num=[11, 22, 33, 44];
// console.log(num.includes(33))
// console.log(num.includes(55))


// Q3
// let subjects=["html","css","javascript","python"]
// console.log(subjects.includes("html"))
// console.log(subjects.includes("maths"))


// Q4
// includes() returns a Boolean value (true or false) depending on whether the specified element exists in an array.


// Q5
// Yes! includes() works with both numbers and strings. It checks whether the specified value exists in an array.


// reverse

// Q1
// let num1=[1,2,3,4,5,6]
// num1.reverse()
// console.log(num1)

// Q2
// let alpha=["A", "B", "C", "D"];
// alpha.reverse()
// console.log(alpha)


// Q3
// let city=["sanchore","jaipur","ahemdabad","mumbai"]
// city.reverse()
// console.log(city)


// Q4
// reverse() modifies the original array instead of creating a new array.


// Q5
// In-place means that a method modifies the original array directly instead of creating a new array.


// sort


// Q1
// let arr=["praveen","rameks","ronak","priyans","rohit"]
// arr.sort()
// console.log(arr)

// Q2
// let animal=["Dog", "Cat", "Elephant", "Ant"];
// animal.sort()
// console.log(animal)


// Q3
// let num=[40, 100, 5, 25];
// num.sort()
// console.log(num)


// Q4
// because the sort give the on the basis of the ascii valuse and convert the number to the string so it give the wrong order


// Q5
// Yes. The sort() method modifies the original array (in-place). It does not create a new array.


// join


// Q1
// let subject=["html","css","javascript","python"]
// let newsubject=subject.join("|")
// console.log(newsubject)

// Q2
// let sub=["HTML", "CSS", "JavaScript"]
// console.log(sub.join("-"))


// Q3
// let favoritesub=["HTML", "CSS", "JavaScript"]
// console.log(favoritesub.join("/"))


// Q4
// It joins all array elements using a comma (,) by default.
// let arr = ["A", "B", "C"];
// console.log(arr.join());  "A,B,C"


// Q5
// A string. join() returns a string, not an array.


// concat

// Q1
// let num1=[1,2,3]
// let num2=[4,5,6]
// console.log(num1.concat(num2))


// Q2
// let arr1 = [1, 2]
// let arr2 = [3, 4]
// console.log(arr1.concat(arr2))

// Q3
// let arr3 = [1, 2]
// let arr4 = [3, 4]
// let arr5=[5,6]
// console.log(arr3.concat(arr4,arr5))

// Q4
// no concate  dont change the array it give the an new array


// Q5
// yes we can combine more tan 2 array in the on single concate


// slice

// Q1
// let arr1=[5, 10, 15, 20, 25, 30]
// let extrated=arr1.slice(2,5)
// console.log(arr1,extrated)

// Q2
// let arr2=[10, 20, 30, 40, 50]
// console.log(arr2.slice(1,4))
// console.log(arr2)

// Q3
// let arr3=[1,2,3,4,5,6]
// console.log(arr3.slice(1,4))


// Q4
// No. slice() does not modify the original array; it returns a new array.


// Q5
// It copies elements from the starting index to the end of the array.


// splice


// Q1
// let names=["Jenil", "Mahir", "Arjun"]
// names.splice(1,0,"Krishna")
// console.log(names)


// Q2
// let arr2=[10, 20, 30, 40, 50]
// arr2.splice(1,2,10,12)
// console.log(arr2)

// Q3
// let nums=[100, 200, 300];
// nums.splice(1,1,250)
// console.log(nums)


// Q4
// slice(): Returns a new array without changing the original.
// splice(): Modifies the original array by adding, removing, or replacing elements.


// Q5
// yes splice change the original array


// tostring


// Q1
// let movies=["domsday","brand-new day","dark knight","avatar"]
// console.log(movies.toString())

// Q2
// let arr2=[1, 2, 3, 4];
// console.log(arr2.toString())


// Q3
// let subject=["maths","css","javascript","java"]
// console.log(subject.toString())


// Q4
// toString(): Converts array elements into a comma-separated string.
// join(): Converts array elements into a string using a separator you choose.

// Q5
// Comma (,) is used as the default separator.


// fill


// Q1
// let num1=[1,2,3,4,5,6]
// num1.fill(10)
// console.log(num1)


// Q2
// let num2=[1, 2, 3, 4, 5]
// num2.fill(0)
// console.log(num2)


// Q3
// let names=["hi","heyy","nice","wow"]
// names.fill("hello")
// console.log(names)


// Q4
// yes fil change the original array 


// Q5
// yes it can change the on part od the array
