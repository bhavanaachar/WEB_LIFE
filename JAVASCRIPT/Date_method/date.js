// let date=new Date()                 //2026-12-02

// console.log(date);

// let date=new Date(2020,0,14)        //2020-10-03

// console.log(date);

// let date=new Date("2020-0-03")      //invalid date

// console.log(date);

//in number format, month starts from o which is equivalent to jan, but in string, we cannot give 0,, month starts from 1 

//getter method of date object

// let date=new Date()

// console.log(date.getDate());   //2

// console.log(date.getMonth());  //11

// console.log(date.getFullYear());  //2026

// console.log(date.getDay());   //3

// console.log(date.getHours());  //11

// console.log(date.getMinutes());  //56

// console.log(date.getMilliseconds());  //577

// console.log(date.getSeconds());   //50

// console.log(date.getTime());    //1796192885944

// console.log(date.getTimezoneOffset());  


//setter methods in date object

let date = new Date();

console.log("Original Date:", date);

// Change day
date.setDate(15);

// Change month (0 = January, 11 = December)
date.setMonth(5);

// Change year
date.setFullYear(2030);

// Change hours
date.setHours(10);

// Change minutes
date.setMinutes(30);

// Change seconds
date.setSeconds(45);

// Change milliseconds
date.setMilliseconds(500);

console.log("Modified Date:", date);










