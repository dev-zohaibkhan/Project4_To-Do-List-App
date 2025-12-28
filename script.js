let input = document.querySelector("form input");
let btn = document.querySelector("form button");
let container = document.querySelector(".container");
let ul = document.createElement("ul");
container.appendChild(ul);
 let count = 1;
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  if (input.value.trim() === "") {
    alert("Please enter the task");
    return;
  }
 
  let li = document.createElement("li");
  ul.appendChild(li);
  let span = document.createElement("span");
  span.innerText =count+ ". " + input.value;
  count++;
  li.appendChild(span);
  input.value = "";

  let eachBtn = document.createElement("button");
  eachBtn.classList.add("btn");
  eachBtn.innerText = " \u2716"; // this icon for remove list
  li.appendChild(eachBtn);
  eachBtn.addEventListener("click", () => {
    li.remove();
  });
});
