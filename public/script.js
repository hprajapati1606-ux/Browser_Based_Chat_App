const socket = io();

const $joinBtn = document.getElementById("joinBtn");
const $username = document.getElementById("username");
const $room = document.getElementById("room");
const $chatSection = document.getElementById("chatSection");
const $messages = document.getElementById("messages");
const $msgForm = document.getElementById("msgForm");
const $msgInput = document.getElementById("msgInput");
const $typing = document.getElementById("typing");
const $roomName = document.getElementById("roomName");
const $userCount = document.getElementById("userCount");

let joined = false;
let typingTimeout = null;

function formatTime(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function addMessage({ username, text, timestamp }, self = false) {
  const el = document.createElement("div");
  el.className = "msg" + (self ? " self" : "");
  el.innerHTML = `
    <div class="meta"><strong>${username}</strong> • ${formatTime(timestamp)}</div>
    <div class="text"></div>
  `;
  el.querySelector(".text").textContent = text;
  $messages.appendChild(el);
  $messages.scrollTop = $messages.scrollHeight;
}

function addSystemMessage(text) {
  const el = document.createElement("div");
  el.className = "msg system";
  el.textContent = text;
  $messages.appendChild(el);
  $messages.scrollTop = $messages.scrollHeight;
}

$joinBtn.addEventListener("click", () => {
  if (joined) return;
  const username = ($username.value || "Guest").slice(0, 20);
  const room = ($room.value || "general").slice(0, 20);
  socket.emit("join", { username, room });
  $roomName.textContent = `#${room}`;
  document.querySelector(".join").classList.add("hidden");
  $chatSection.classList.remove("hidden");
  joined = true;
  $msgInput.focus();
});

$msgForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = $msgInput.value.trim();
  if (!text) return;
  socket.emit("chatMessage", text);
  addMessage({ username: "You", text, timestamp: Date.now() }, true);
  $msgInput.value = "";
  socket.emit("typing", false);
});

$msgInput.addEventListener("input", () => {
  if (!joined) return;
  socket.emit("typing", true);
  if (typingTimeout) clearTimeout(typingTimeout);
  typingTimeout = setTimeout(() => socket.emit("typing", false), 800);
});

// Socket listeners
socket.on("message", (payload) => addMessage(payload));
socket.on("system", ({ text }) => addSystemMessage(text));
socket.on("typing", ({ username, isTyping }) => {
  $typing.textContent = isTyping ? `${username} is typing...` : "";
});
socket.on("roomUsers", ({ room, users, count }) => {
  $userCount.textContent = `${count} online`;
});