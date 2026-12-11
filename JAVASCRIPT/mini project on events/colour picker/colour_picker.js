let input = document.getElementsByTagName('input')[0];

let ApplyBtn = document.getElementById('btn2');
let randomBtn = document.getElementById('btn1');

// APPLY BUTTON
ApplyBtn.addEventListener('click', function(e) {

    e.preventDefault();

    let value = input.value;

    document.body.style.backgroundColor = value;

    input.value = "";

});


// RANDOM BUTTON
randomBtn.addEventListener('click', function(e) {

    e.preventDefault();

    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    let randomColor = `rgb(${r}, ${g}, ${b})`;

    document.body.style.backgroundColor = randomColor;

    console.log(randomColor);

});