
  const head = document.getElementById("heading");
  const paragraph = document.querySelector(".paragraph");
  const button = document.getElementById("button");

heading.textContent = "JavaScript is powerful!";
heading.style.color = "blue";

// other important DOM property 
// element.textContent
// element.innerHTML
// element.value
// element.style
// element.classList.add()
// element.classList.remove()
// element.classList.toggle()

// Event when we click ,type,press interactive with website and make it interactive by using the event

const click = document.querySelector("#clickBtn");
const output = document.querySelector("#output");

button.addEventListener("click", function() {   // (event name,event handler)
  output.textContent = "You clicked the button!";
});