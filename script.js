// Select the parent task list
const taskList = document.querySelector("#taskList");

// Our tasks
const tasks = [
  "Study JavaScript",
  "Practice English",
  "Build a website"
];

// Create each task
tasks.forEach((taskText, index) => {

  // Create the list item
  const task = document.createElement("li");

  // Create the task text
  const text = document.createElement("span");
  text.textContent = taskText;
  text.classList.add("task-text");

  // Create the Edit button
  const editButton = document.createElement("button");
  editButton.textContent = "Edit";

  // Add data to the button
  editButton.dataset.action = "edit";
  editButton.dataset.taskIndex = index;

  // Add text and button to the task
  task.append(text, editButton);

  // Add the task to the parent list
  taskList.append(task);
});


// ONE event listener for the parent list
taskList.addEventListener("click", handleTaskEvent);
taskList.addEventListener("keydown", handleTaskEvent);


// Event handler
function handleTaskEvent(event) {

  // Handle Edit button click
  if (
    event.type === "click" &&
    event.target.dataset.action === "edit"
  ) {

    // Find the task
    const task = event.target.parentElement;

    // Find the current text
    const text = task.querySelector(".task-text");

    // Create an input
    const input = document.createElement("input");

    // Put the current task text inside the input
    input.value = text.textContent;

    // Store task information
    input.dataset.taskIndex = event.target.dataset.taskIndex;

    // Remove the old text
    text.remove();

    // Add the input
    task.append(input);

    // Put the cursor inside the input
    input.focus();
  }


  // Handle Enter key
  if (
    event.type === "keydown" &&
    event.key === "Enter" &&
    event.target.tagName === "INPUT"
  ) {

    // Get the input
    const input = event.target;

    // Find the task
    const task = input.parentElement;

    // Create the new text element
    const text = document.createElement("span");

    // Save the new text
    text.textContent = input.value.trim();

    // Give it the same class
    text.classList.add("task-text");

    // Remove the input
    input.remove();

    // Add the new text
    task.append(text);
  }
}