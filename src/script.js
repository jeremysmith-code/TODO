let form = document.querySelector("form");
let todoItems = [];
let list = document.querySelector("ul");
let todosContainer = document.querySelector("#todos");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let formData = new FormData(form);

  let todoText = formData.get("text");

  if (todoText === "") {
    return;
  }

  todoItems.push(todoText);
  let listItem = document.createElement("li");
  listItem.classList.add(
    "ml-8",
    "px-10",
    "py-7",
    "border-b",
    "border-gray-400",
    "flex",
    "items-center",
    "justify-between",
  );
  listItem.innerHTML = `
    <div class="flex items-center gap-4">
      <input type="checkbox"  name="activity" />
      <span>${todoText}</span>
      </div>
      <button type="button" class="text-gray-400 hover:text-white">
        <img src="icon-cross.svg" alt="" />
      </button>
  `;
  list.appendChild(listItem);

  if (todoItems.length > 0) {
    todosContainer.classList.remove("hidden");
  }

  let check = document.querySelectorAll("img");
  check.forEach((check) => {
    check.addEventListener("click", (event) => {
      event.target.parentElement.parentElement.remove();
    });
  });
  let checkbox = document.querySelectorAll("input[name='activity']");
  checkbox.forEach((checkbox) => {
    checkbox.addEventListener("change", (event) => {
      if (event.target.checked) {
        event.target.parentElement.classList.add("line-through");
      } else {
        event.target.parentElement.classList.remove("line-through");
      }
    });
  });

  let clearButton = document.getElementById("clear-completed");
  clearButton.addEventListener("click", () => {
    let completedItems = document.querySelectorAll(
      "input[name='activity']:checked",
    );
    completedItems.forEach((item) => {
      item.parentElement.remove();
    });
  });
});
