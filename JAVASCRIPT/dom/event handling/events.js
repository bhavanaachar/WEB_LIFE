//handling events

//Inline event handling

// function handlingClick(){

//     console.log("I am ur boss");

// }

//assigning event property

// let btn=document.getElementById("btn")

// btn.onclick=function print(){

//     console.log("Hello js");
    
// }

//addEventListener:

let btn=document.getElementById("btn")

btn.addEventListener("mouseenter",function(){
    
    console.log("Mouse entered");
    
})