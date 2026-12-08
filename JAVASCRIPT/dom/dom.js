//console.log(window.document);

//console.log(document);  //we can directly acess html structure by giving document

//documnet is entry point of js to acess html structure

//dom manipulation

//1. selecting html elements

// a. getElementByID:

// let a =document.getElementById("head")

// console.log(a);

//b. getElementByClassName

// let a = document.getElementsByClassName("head");

// console.log(a);

//to acess individual elements

// console.log(a[0].innerText); // Hello JS

// console.log(a[1].innerText); // Welcome

// console.log(a[2].innerText); // Learning DOM

//c. getElemetByTagName

// let a = document.getElementsByTagName("h1");

// console.log(a);

//d. query selector:used to select the first HTML element that matches the specified CSS selector.

//selecting id:

// let a = document.querySelector("#head");

// console.log(a);

// console.log(a.innerText);

//selecting class:

// let a = document.querySelector(".heading");

// console.log(a);

// console.log(a.innerText);

//e. QuerySelectorAll:

// let a = document.querySelectorAll(".heading");

// console.log(a);


//modifying HTML content

//1. innerHTML: get or set html content

//getting html content

// let a = document.getElementById("container");

// console.log(a.innerHTML);

//setting html content

// let a = document.getElementById("container");

// a.innerHTML = "<h2>Welcome</h2><p>JavaScript DOM</p>";

