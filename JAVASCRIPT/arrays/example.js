
const cart = [
    { id: 1, name: "Laptop", price: 50000, quantity: 1 },
    { id: 2, name: "Mouse", price: 500, quantity: 2 },
    { id: 3, name: "Keyboard", price: 1500, quantity: 1 }
];

//1.Calculate the total cart value.

// let total = cart.reduce((acc, curr) => {
//     return acc + (curr.price * curr.quantity);
// }, 0);

// console.log(total);  //52500

//2.Find products whose price is greater than 1000.

// let result = cart.filter((item) => {
//     return item.price > 1000;
// });

// console.log(result);

//3. Create a new array containing only product names.

// let names = cart.map((item) => {
//     return item.name;
// });

// console.log(names);

//4. Find the product with ID 2.

// let product = cart.find((item) => {
//     return item.id === 2;
// });

// console.log(product);

//5. Increase the quantity of product ID 1 without modifying the original array.

// let updatedCart = cart.map((item) => {
//     if (item.id === 1) {
//         return { ...item, quantity: item.quantity + 1 };
//     }

//     return item;
// });

// console.log(updatedCart);
// console.log(cart);


const students = [
    { name: "Aditi", marks: 85 },
    { name: "Rahul", marks: 35 },
    { name: "Sneha", marks: 92 },
    { name: "Priya", marks: 78 },
    { name: "Kiran", marks: 65 }
];

//1. Filter students who passed (marks greater than or equal to 35).

// let passed = students.filter((student) => {
//     return student.marks >= 35;
// });

// console.log(passed);

//2.  Find the student who scored the highest marks.

// let topper = students.reduce((max, curr) => {
//     return curr.marks > max.marks ? curr : max;
// });

// console.log(topper);

//3.Calculate the average marks.

// let total = students.reduce((acc, curr) => {
//     return acc + curr.marks;
// }, 0);

// let average = total / students.length;

// console.log(average);

//4.Create a new array containing only student names.

// let names = students.map((student) => {
//     return student.name;
// });

// console.log(names);

//10. Sort students based on marks in descending order without modifying the original array.

// let sortedStudents = [...students].sort((a, b) => {
//     return b.marks - a.marks;
// });

// console.log(sortedStudents);