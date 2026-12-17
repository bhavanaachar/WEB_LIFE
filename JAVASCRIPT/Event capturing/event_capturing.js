
let grandparent = document.getElementById("grandparent");
let parent = document.getElementById("parent");
let child = document.getElementById("child");

grandparent.addEventListener("click", () => {
    console.log("Grandparent clicked");
}, true);

parent.addEventListener("click", () => {
    console.log("Parent clicked");
}, true);

child.addEventListener("click", () => {
    console.log("Child clicked");
}, true);
