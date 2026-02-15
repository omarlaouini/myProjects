/*
#### 4. Drag-and-Drop Kanban Board

- **The Task:** Create three columns (To Do, Doing, Done). Allow the user to drag a "card" from one column to another.
- **The Twist:** Save the state to `localStorage` so the board remains after a refresh.
- **What you learn:** The HTML5 Drag and Drop API, DOM event bubbling, JSON serialization.
 */

const dragItem = document.getElementById("dragItem");
if (localStorage.getItem("drop").includes("drop"))
  document
    .getElementById(`${localStorage.getItem("drop")}`)
    ?.appendChild(dragItem);
function allowDrop(ev) {
  ev.preventDefault();
}

// 2. What happens when dragging starts
function drag(ev) {
  // Set the data type to "text" and the value to the element's ID
  ev.dataTransfer.setData("text", ev.target.id);
}

// 3. What happens when the item is dropped
function drop(ev) {
  ev.preventDefault();
  // Get the ID of the data that was dragged

  // Append the dragged element to the drop zone
  if (ev.target.id.includes("drop")) {
    ev.target.appendChild(dragItem);
  }
  populateStorage(ev);
}

function populateStorage(dragItem) {
  if (dragItem.target.id.includes("drop"))
    localStorage.setItem("drop", dragItem.target.id);
  console.log(localStorage);
}
