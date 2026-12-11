
let inputField = document.getElementById("input");

let form = document.getElementById("myform");

let imageContainer = document.getElementById("imageContainer");

let img;

// Handling form submission
form.addEventListener("submit", function(e) {

    e.preventDefault();

    let inputValue = inputField.value;

    // Creating image element
    img = document.createElement("img");

    img.setAttribute("src", inputValue);
    img.setAttribute("alt", "Image");

    // Default styling
    img.style.width = "200px";
    img.style.height = "200px";

    imageContainer.innerHTML = "";

    imageContainer.append(img);

});


// Handling resize button
let resizeBtn = document.getElementById("resizeBtn");

resizeBtn.addEventListener("click", function() {

    if (!img) {
        alert("Please upload an image first");
        return;
    }

    let width = document.getElementById("width").value;

    let height = document.getElementById("height").value;

    // Updating image dimensions
    if (width !== "") {
        img.style.width = width + "px";
    }

    if (height !== "") {
        img.style.height = height + "px";
    }

});
