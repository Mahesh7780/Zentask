let tasks = [];

// Motivational sentences
const motivationalTexts = [
  "Keep it up! 💪",
  "You're doing amazing! 🌟",
  "Another one down! 🔥",
  "Proud of you! 🙌",
  "Small steps make big progress! 🚀",
  "Consistency is key! 🗝️",
  "Look at you go! 💥",
  "You're unstoppable! 🦾",
  "Every tick is progress! ✅",
  "Stay focused, you're winning! 🎯"
];

// Add a new task
const addTask = () => {
  const taskInput = document.getElementById("task-input");
  const text = taskInput.value.trim();
  if (text) {
    tasks.push({ text, completed: false });
    taskInput.value = "";
    renderTasks();
  }
};

// Render all tasks
const renderTasks = () => {
  const taskList = document.getElementById("task-list");
  taskList.innerHTML = "";

  // ✅ Show welcome message if no tasks exist
  if (tasks.length === 0) {
    const welcomeMsg = document.createElement("li");
    welcomeMsg.classList.add("welcome-message");
    welcomeMsg.innerHTML = `<p>Welcome! Start by adding your first task 🚀</p>`;
    taskList.appendChild(welcomeMsg);

    // Reset motivational message when empty
    const messageElement = document.querySelector(".details-container p");
    messageElement.textContent = "Welcome back! Let’s get started 💪";
    return; // stop here — don’t render tasks
  }

  // Render normal tasks
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.classList.add("task-item");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <label class="task-label">
        <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""}>
        <span class="custom-checkbox"></span>
        <p>${task.text}</p>
      </label>
      <div class="actions">
        <button class="edit-btn">✏️</button>
        <button class="delete-btn">🗑️</button>
      </div>
    `;

    // Event listeners
    li.querySelector(".checkbox").addEventListener("change", () => toggleTaskCompleted(index));
    li.querySelector(".delete-btn").addEventListener("click", () => deleteTask(index));
    li.querySelector(".edit-btn").addEventListener("click", () => editTask(index));

    taskList.appendChild(li);
  });

  updateProgress();
};

// Toggle task completion
const toggleTaskCompleted = (index) => {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();

  const messageElement = document.querySelector(".details-container p");
  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;

  // Fade transition
  messageElement.style.opacity = 0;

  setTimeout(() => {
    if (totalCount > 0 && completedCount === totalCount) {
      messageElement.textContent = "🎉 All tasks completed! You nailed it! 🏆";
    } else if (tasks[index].completed) {
      const randomMsg = motivationalTexts[Math.floor(Math.random() * motivationalTexts.length)];
      messageElement.textContent = randomMsg;
    } else {
      messageElement.textContent = "Keep it up! 💪";
    }
    messageElement.style.opacity = 1;
  }, 250);
};

// Delete task
const deleteTask = (index) => {
  tasks.splice(index, 1);
  renderTasks();
};

// Edit task
const editTask = (index) => {
  const newText = prompt("Edit your task:", tasks[index].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    renderTasks();
  }
};

// Update progress bar & completed count
const updateProgress = () => {
  const completed = tasks.filter(t => t.completed).length;
  const total = tasks.length;
  const progress = total ? (completed / total) * 100 : 0;

  document.getElementById("progress").style.width = `${progress}%`;
  document.getElementById("numbers").textContent = `${completed}/${total}`;
};

// 🟢 Ensure welcome message shows on load
document.addEventListener("DOMContentLoaded", () => {
  renderTasks();
});

// Form submit listener
document.getElementById("task-form").addEventListener("submit", (e) => {
  e.preventDefault();
  addTask();
});
