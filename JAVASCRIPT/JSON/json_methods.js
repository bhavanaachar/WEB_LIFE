//json methods

//1. json.parse()

//2. json.strigify()

//1. JSON.stringify():Converts a JavaScript object into a JSON string.

//Example:

// let student = {
//     name: "Bhavana",
//     age: 22
// };

// let result = JSON.stringify(student);

// console.log(result);

// console.log(typeof result);

//2.JSON.parse():Converts a JSON string into a JavaScript object.

//Example:

// let data = '{"name":"Bhavana","age":22}';

// let result = JSON.parse(data);

// console.log(result);

// console.log(result.name);

// console.log(result.age);

// console.log(typeof result);

//difference between stringify() and parse()

// stringify()	                                    parse()

// Object → String	                                String → Object

// Converts data into JSON format	                Converts JSON into JS object

// Used to send data	                            Used to read received data