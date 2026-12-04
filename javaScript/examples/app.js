import { toggleLesson } from "./tracker.js";

let lessons = [];
let nextId = 1;
const form = document.querySelector("#add-form");
const input = document.querySelector("#title");
const list = document.querySelector("#lessons");
const summary = document.querySelector("#summary");

function render() {
  list.replaceChildren();
  for (const lesson of lessons) {
    const item = document.createElement("li");
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = lesson.done;
    checkbox.addEventListener("change", () => {
      lessons = toggleLesson(lessons, lesson.id);
      render();
    });
    label.append(checkbox, document.createTextNode(lesson.title));
    item.append(label);
    list.append(item);
  }
  summary.textContent = `${lessons.filter((l) => l.done).length}/${lessons.length} completed`;
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  lessons = [...lessons, { id: nextId++, title, done: false }];
  input.value = "";
  render();
  input.focus();
});
render();
