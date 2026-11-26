// ---------- Quotes ----------
const quotes = [
  "The secret of getting ahead is getting started. — Mark Twain",
  "It always seems impossible until it's done. — Nelson Mandela",
  "Don't watch the clock; do what it does. Keep going. — Sam Levenson",
  "Small daily improvements lead to stunning results.",
  "Focus on being productive instead of busy. — Tim Ferriss",
  "You don't have to be great to start, but you have to start to be great.",
];
const quoteEl = document.getElementById("quote");
function newQuote() {
  quoteEl.textContent = quotes[Math.floor(Math.random() * quotes.length)];
}
document.getElementById("new-quote").addEventListener("click", newQuote);
newQuote();

// ---------- Pomodoro timer ----------
const timeEl = document.getElementById("time");
const startBtn = document.getElementById("start");
const sessionsEl = document.getElementById("sessions");
let minutes = 25;
let remaining = minutes * 60;
let timerId = null;
let sessions = Number(localStorage.getItem("sessions")) || 0;
sessionsEl.textContent = sessions;

function render() {
  const m = String(Math.floor(remaining / 60)).padStart(2, "0");
  const s = String(remaining % 60).padStart(2, "0");
  timeEl.textContent = `${m}:${s}`;
  document.title = timerId ? `${m}:${s} — FocusFlow` : "FocusFlow — Study Smarter";
}

function stop() {
  clearInterval(timerId);
  timerId = null;
  startBtn.textContent = "Start";
}

function tick() {
  remaining--;
  if (remaining <= 0) {
    stop();
    remaining = 0;
    if (minutes === 25) {
      sessions++;
      localStorage.setItem("sessions", sessions);
      sessionsEl.textContent = sessions;
    }
    alert(minutes === 25 ? "Focus session done! Take a break." : "Break over, back to work!");
    remaining = minutes * 60;
  }
  render();
}

startBtn.addEventListener("click", () => {
  if (timerId) return stop();
  timerId = setInterval(tick, 1000);
  startBtn.textContent = "Pause";
});

document.getElementById("reset").addEventListener("click", () => {
  stop();
  remaining = minutes * 60;
  render();
});

document.querySelectorAll(".mode").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".mode.active").classList.remove("active");
    btn.classList.add("active");
    stop();
    minutes = Number(btn.dataset.min);
    remaining = minutes * 60;
    render();
  });
});

// ---------- Tasks (saved in localStorage) ----------
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const countEl = document.getElementById("task-count");
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  list.innerHTML = "";
  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.className = task.done ? "done" : "";

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.addEventListener("change", () => {
      task.done = box.checked;
      save();
      renderTasks();
    });

    const text = document.createElement("span");
    text.textContent = task.text; // textContent, not innerHTML, so input can't inject HTML

    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "×";
    del.setAttribute("aria-label", "Delete task");
    del.addEventListener("click", () => {
      tasks.splice(i, 1);
      save();
      renderTasks();
    });

    li.append(box, text, del);
    list.appendChild(li);
  });
  const left = tasks.filter((t) => !t.done).length;
  countEl.textContent = tasks.length ? `${left} of ${tasks.length} tasks left` : "No tasks yet. Add one above!";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  input.value = "";
  save();
  renderTasks();
});

render();
renderTasks();
