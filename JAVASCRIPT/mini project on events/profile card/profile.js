
let imgField = document.getElementById("img");
let nameField = document.getElementById("name");
let ageField = document.getElementById("age");
let addressField = document.getElementById("address");

let form = document.getElementById("myForm");

let profileBox = document.getElementById("profile");


// Styling body
document.body.style.fontFamily = "Arial";
document.body.style.textAlign = "center";
document.body.style.backgroundColor = "#f2f2f2";


// Styling heading
let heading = document.getElementById("heading");

heading.style.color = "purple";
heading.style.marginTop = "30px";


// Styling main container
let main = document.getElementsByClassName("main")[0];

main.style.display = "flex";
main.style.justifyContent = "center";
main.style.gap = "30px";
main.style.marginTop = "30px";


// Styling both boxes
let boxes = document.getElementsByClassName("box");

for (let box of boxes) {

    box.style.width = "350px";
    box.style.minHeight = "350px";
    box.style.border = "2px solid purple";
    box.style.padding = "20px";
    box.style.backgroundColor = "white";
    box.style.borderRadius = "10px";
    box.style.textAlign = "left";

}


// Styling input fields
let inputs = document.getElementsByTagName("input");

for (let input of inputs) {

    input.style.padding = "8px";
    input.style.marginTop = "8px";

}


// Styling button
let btn = document.getElementsByTagName("button")[0];

btn.style.backgroundColor = "purple";
btn.style.color = "white";
btn.style.padding = "10px 25px";
btn.style.border = "none";
btn.style.borderRadius = "5px";
btn.style.cursor = "pointer";


// Form submission
form.addEventListener("submit", function(e) {

    e.preventDefault();

    let imgValue = imgField.files[0];
    let nameValue = nameField.value;
    let ageValue = ageField.value;
    let addressValue = addressField.value;


    // Creating image
    let img = document.createElement("img");

    img.setAttribute("src", URL.createObjectURL(imgValue));


    // Styling image
    img.style.width = "100px";
    img.style.height = "100px";
    img.style.borderRadius = "50%";
    img.style.objectFit = "cover";


    // Creating name
    let name = document.createElement("h3");

    name.innerText = "Name: " + nameValue;

    name.style.color = "purple";


    // Creating age
    let age = document.createElement("p");

    age.innerText = "Age: " + ageValue;


    // Creating address
    let address = document.createElement("p");

    address.innerText = "Address: " + addressValue;


    // Clearing previous details
    profileBox.innerHTML = "";

    // Appending elements
    profileBox.append(img);
    profileBox.append(name);
    profileBox.append(age);
    profileBox.append(address);

    profileBox.style.textAlign = "center";

});
