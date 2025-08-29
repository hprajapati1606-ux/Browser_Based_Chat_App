# Project Report: Browser-Based Chat Application

## 1. Title
**Browser-Based Chat Application (Node.js + Socket.IO)**

## 2. Abstract
This project implements a real-time chat application that runs in web browsers. Built with Node.js, Express, and Socket.IO, it enables multiple users to join rooms, exchange messages instantly, see typing indicators, and view online user counts.

## 3. Problem Statement
Modern applications require instant communication. This project demonstrates how to build a lightweight, scalable real-time messaging system over WebSockets with a minimal tech stack.

## 4. Objectives
- Build a responsive browser UI for chat.
- Implement real-time communication using Socket.IO.
- Provide rooms, typing indicators, and system messages.
- Keep the design simple and easy to deploy.

## 5. Methodology
- **Backend:** Node.js (Express + Socket.IO)
- **Frontend:** HTML, CSS, Vanilla JS
- **Protocol:** WebSocket (via Socket.IO)
- **Data:** In-memory store for demo (no DB)

## 6. System Requirements
- Node.js 18+
- A modern web browser

## 7. Implementation
- `server.js`: Express static server + Socket.IO events
    - `join` (username, room) to enter a room
    - `chatMessage` to broadcast messages
    - `typing` for typing indicator
    - `disconnect` to handle exits
- `public/index.html`, `styles.css`, `script.js`:
    - Join form, chat area, messages panel
    - DOM updates for new messages, typing, and counts

## 8. Testing
- Open multiple tabs; verify messages & typing indicators.
- Room isolation: users in different rooms must not receive each other's messages.
- Edge cases: long text (truncated to 500 chars), empty messages blocked on client.

## 9. Results & Discussion
The app delivers low-latency messaging and an intuitive interface. The in-memory user list is sufficient for demos; production deployments would need persistence and authentication.

## 10. Conclusion
This chat app showcases real-time web development fundamentals and is suitable for internship submissions and demos.

## 11. Future Enhancements
- Persist messages & users in a database
- Private DMs, message reactions
- Authentication (JWT/OAuth) & avatars
- Deployed demo via Render/Heroku/Vercel + WebSockets

## 12. References
- Socket.IO Documentation
- Express.js Documentation