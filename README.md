# Browser-Based Chat Application (Node.js + Socket.IO)

A clean, real-time **chat app** that runs in the browser using **Node.js**, **Express**, and **Socket.IO**.

## ✨ Features
- Join with a username & room (default: `#general`)
- Realtime messaging (WebSockets via Socket.IO)
- Typing indicator
- Online user count per room
- System join/leave messages
- Modern, responsive UI (vanilla JS + CSS)

## 🧱 Project Structure
```
Browser_Based_Chat_App/
├─ public/
│  ├─ index.html
│  ├─ styles.css
│  └─ script.js
├─ server.js
├─ package.json
├─ README.md
├─ REPORT_TEMPLATE.md
├─ .gitignore
└─ LICENSE
```

## 🚀 Getting Started

### 1) Install Node.js
Download & install LTS from nodejs.org. Then check:
```bash
node -v
npm -v
```

### 2) Install dependencies
```bash
npm install
```

### 3) Run the app
```bash
npm start
```
Open your browser at **http://localhost:3000**

Open multiple tabs/windows to test realtime chat. Enter different usernames and (optional) room names to chat in separate rooms.

## 🧪 Test Ideas
- Send normal messages & verify timestamps
- Typing indicator appears while user types
- Join/leave messages when users connect/disconnect
- Different rooms (`general`, `sports`, `tech`) are isolated

## 🛡️ Notes
- This demo keeps users in memory; for production use a database (Redis/Mongo) and auth.
- Socket.IO CORS is open for local testing.

## 📦 Dev Mode (auto-restart)
```bash
npm run dev
```
(uses nodemon)

## 📝 Report
A ready-to-fill `REPORT_TEMPLATE.md` is included for internship submission.

## 📄 License
MIT