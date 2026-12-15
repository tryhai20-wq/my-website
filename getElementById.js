const title = document.getElementById("title");
const desc = document.getElementById("desc");

const changeBtn = document.getElementById("changeBtn");
const colorBtn = document.getElementById("colorBtn");
const resetBtn = document.getElementById("resetBtn");

changeBtn.addEventListener("click",function(){
    title.textContent = "JavaScript DOM Changed";
    desc.textContent = "The text was change using js";
});
colorBtn.addEventListener("click",function(){
    title.style.color = "#ff7070";
    desc.style.color = "#14a4f2";
})
resetBtn.addEventListener("click",function(){
    title.textContent = "Welcome to my website";
    desc.textContent = "This is website";
    title.style.color = "#f0f0f0";
    desc.style.color = "#f0f0f0";
})
