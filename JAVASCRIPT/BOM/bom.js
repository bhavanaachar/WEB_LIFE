//window methods

//1.alert(): Prints alert message on the screen.

//window.alert("Invalid credentials")

//2. confirm():It results a boolean value

// let res=window.confirm("Are youu suureee")

// console.log(res);

//3. prompt(): It is used to take user input

// let res=window.prompt("Enter ur name")

// console.log(res);

//4. open():

// function handle(){
//     if(true){
//         // window.open('https://www.google.com/',
//         //     '_blank',
//         //     "width:500px, height: 500px"
//         // )
//         window.close()
//     }
//}

//close()

//task

// let m1 = Number(window.prompt("Enter first subject marks"))

// let m2 = Number(window.prompt("Enter second subject marks"))

// let m3 = Number(window.prompt("Enter third subject marks"))

// let m4 = Number(window.prompt("Enter fourth subject marks"))

// let res = m1 + m2 + m3 + m4

// console.log(res);

//location object

// console.log(location.href);

// console.log(location.pathname);

// console.log(location.host);

// console.log(location.hostname);

// console.log(location.port);


// function handleReload(){
//     location.reload()
// }

//history object

// RELOAD PAGE
// function handleReload() {
//     window.location.reload();
// }


// // GO BACK TO PREVIOUS PAGE
// function handleBack() {
//     window.history.back();
// }


// // GO FORWARD TO NEXT PAGE
// function handleForward() {
//     window.history.forward();
// }


// // OPEN GOOGLE IN NEW WINDOW
// function handleOpen() {
//     window.open(
//         "https://www.google.com/",
//         "_blank",
//         "width=500,height=500"
//     );
// }

//storage object

//1. local storage:

//2. session storage

// let email="somu@gmail.com"

// let password="123456"

// localStorage.setItem(email,password)

// let gettingdatafromBrowser=localStorage.getItem(email)

// console.log(gettingdatafromBrowser);

//session storage

localStorage.clear() // clearing local storage

let email="somu@gmail.com"

let password="123456"

sessionStorage.setItem(email,password)

let gettingdatafromBrowser=sessionStorage.getItem(email)

console.log(gettingdatafromBrowser);





