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

//1. innerHTML: get or set html element

//getting html content

// let a = document.getElementById("container");

// console.log(a.innerHTML);

//setting html content

// let a = document.getElementById("container");

// a.innerHTML = "<h2>Welcome</h2><p>JavaScript DOM</p>";

//2. innerText: get or set html content

// let section=document.getElementsByTagName('section')[0]

// section.innerText="Heyy Im inner text"

//insert one image from js

// let div = document.getElementById("container");

// div.innerHTML = "<img src='https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80' width='200'>";

//inserting styling

// let section=document.getElementsByTagName('section')[0]

// section.style.color="red"

// section.style.backgroundColor="yellow"

//modify attributes

//1. getting an attributes

// let image=document.getElementsByTagName("img")[0]

// console.log(image.getAttribute("src"));

// console.log(image.getAttribute("alt"));

//2. set attribute

// let image=document.getElementsByTagName("img")[0]

// console.log(image.setAttribute("src","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScHlnxzYTczU2EtcMqGqmn7Z5Zerd3YQHcf740WvC69w&s=10"));

//3. remove Atrributes

//let image=document.getElementsByTagName("img")[0]

// image.removeAttribute("src")

//4. has attribute: It returns boolean

//console.log(image.hasAttribute("src"));


//creating an html element from js

// let head=document.createElement("h1")

// head.innerText="Hello JS"

// document.body.append(head)

//creating a vodeo tag

// let head = document.createElement("video");

// head.setAttribute("src", "https://cdn.pixabay.com/video/2026/11/09/388064_large.mp4");

// head.setAttribute("muted", "");
// head.setAttribute("loop", "");
// head.setAttribute("controls", "");


// head.style.width = "400px";
// head.style.height = "250px";

// document.body.append(head);

//create a single video with multiple src

// Creating video element
let video = document.createElement("video");

// First source
let src1 = document.createElement("source");

src1.setAttribute("src", "https://cdn.pixabay.com/video/2026/11/09/388064_large.mp4");
src1.setAttribute("type", "video/mp4");

// Second source
let src2 = document.createElement("source");

src2.setAttribute("src", "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4");
src2.setAttribute("type", "video/mp4");

// Appending sources
video.append(src1);
video.append(src2);

// Video attributes
video.setAttribute("controls", "");
video.setAttribute("width", "500");

// Appending video
document.body.append(video);