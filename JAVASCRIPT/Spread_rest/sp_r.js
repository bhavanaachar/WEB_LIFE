//spraed and rest operator:changes made to one variable dosent reflect in another copy (shallow copy)

// let OriginalArray=['raja','rani','somu']

// let copiedArray=[...OriginalArray]

// copiedArray.push("Akash")

// console.log("Original array:",OriginalArray);

// console.log("Copied array:",copiedArray);

//without spread and rest: Changes made to one array reflects in other array

let OriginalArray=['raja','rani','somu']

let CopiedArray=OriginalArray

console.log("Before updating");

OriginalArray.push("akash")

console.log(OriginalArray);

console.log(CopiedArray);

console.log("After updating");

console.log(OriginalArray);

console.log(CopiedArray);




