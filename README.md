### `README.md`


# 🎨 SyncSpace - Real-Time Collaborative Whiteboard

SyncSpace is a real-time collaborative whiteboard application that allows multiple users to draw, brainstorm, and visualize ideas together in shared rooms. Built with the MERN stack and Socket.io for low-latency communication.


<p align="center">
  <img src="https://github.com/user-attachments/assets/302bd602-093e-4b2d-8f54-dd1ac53c7d47" width="100%" alt="SyncSpace Whiteboard Interface" style="border-radius: 10px; margin-bottom: 20px;">
  <br>
  <em>The Collaborative Whiteboard Interface</em>
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/0054f330-6f25-4c4e-8edd-18f72ae7f917" width="100%" alt="SyncSpace Welcome Screen" style="border-radius: 10px;">
  <br>
  <em>Welcome / Join Room Screen</em>
</p>

## 🚀 Features

- **Real-Time Collaboration**: See drawings appear instantly on all connected screens.
- **Live Cursors**: Track other users' mouse movements with named tags.
- **Drawing Tools**: Pencil (Freehand), Rectangle, Circle, and Eraser.
- **Customization**: Change stroke colors and thickness.
- **Undo/Redo**: robust history management for mistakes.
- **Persistence**: Drawing history is saved to MongoDB, so new users see existing drawings upon joining.
- **Download as Image**: Export your whiteboard as a high-quality PNG.
- **Room System**: Join specific rooms via unique Room IDs.

## 🛠️ Tech Stack

**Frontend:**
- [React.js](https://reactjs.org/) (Vite)
- [Konva.js](https://konvajs.org/) / React-Konva (Canvas manipulation)
- [Tailwind CSS](https://tailwindcss.com/) (Styling)
- [Socket.io-client](https://socket.io/) (Real-time communication)

**Backend:**
- [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- [Socket.io](https://socket.io/) (WebSockets)
- [MongoDB](https://www.mongodb.com/) (Database for storing room history)

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository
```bash
git clone https://github.com/Yash-Bagul07/SyncSpace.git
cd SyncSpace
````

### 2\. Backend Setup

Navigate to the server folder and install dependencies.

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
```

Start the server:

```bash
npm run dev
# or
node server.js
```

### 3\. Frontend Setup

Open a new terminal, navigate to the client folder, and install dependencies.

```bash
cd client
npm install
```

Create a `.env` file in the `client` directory (optional for localhost):

```env
VITE_BACKEND_URL=http://localhost:5000
```

Start the React app:

```bash
npm run dev
```

### 4\. Usage

1.  Open your browser and go to `http://localhost:5173`.
2.  Enter a **Room ID** (e.g., `room1`) and your **Name**.
3.  Share the Room ID with a friend or open a new tab to test collaboration\!

## 🤝 Contributing

Contributions are welcome\!

1.  Fork the project.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.



```
