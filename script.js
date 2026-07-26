const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");
const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");

function moveButton() {

    let x = Math.floor(Math.random() * 450) -275;
    let y = Math.floor(Math.random() * 350) -350;
    noBtn.style.transform = 'translate(${x}px, ${y}px)';
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseover", moveButton);

noBtn.addEventListener("touchstart", function(e){
    e.preventDefault();
    moveButton();
});

yesBtn.addEventListener("click", function(){
    noBtn.style.transform = "translate(200px, 600px)";
    questionContainer.style.display = "none";
    resultContainer.style.display = "block";
});
