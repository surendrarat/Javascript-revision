// Connect html with javascript 

const nameInput =document.getElementById("nameInput");
const showBtn =document.getElementById("showBtn");
const displayName =document.getElementById("displayName");

// write the button logic 

showBtn.addEventListener("click" ,function () {
  const enterName= nameInput.value;
  displayName.textContent=enterName;
})