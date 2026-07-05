//task-1:
const themeBtn = document.getElementById("theme-btn");
const body = document.body;
const hoverBox = document.getElementById("hover-box");

themeBtn.addEventListener("click", function(){
    body.classList.toggle("dark-mode");
});

hoverBox.addEventListener("mouseenter", function() {
    hoverBox.classList.add("hightlight");
});

hoverBox.addEventListener("mouseleave", function() {
    hoverBox.classList.remove("hightlight");
});


//task-2:
const swapBtn = document.getElementById("swap-btn");
const profilePic = document.getElementById("profile-pic");
const disableBtn = document.getElementById("disable-btn");

swapBtn.addEventListener("click", function() {
    profilePic.src = "https://via.placeholder.com/150/0000FF/808080?Text=New+Image";
    profilePic.alt = "New Profile Image";
});

disableBtn.addEventListener("click", function() {
    disableBtn.disable = true;
});

//task-3:
const itemList = document.getElementById("item-list");
const btn = document.getElementById("add-item-btn");


btn.addEventListener("click", function() {
    const newItem = document.createElement("li");
    newItem.textContent = "New dynamically added item";
    itemList.appendChild(newItem);
});
