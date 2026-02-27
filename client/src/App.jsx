// client/src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RoomJoin from "./components/RoomJoin";
import Whiteboard from "./components/Whiteboard";
import "./App.css";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<RoomJoin />} />
        
        {/* The Whiteboard Room */}
        <Route path="/room/:roomId" element={<Whiteboard />} />
      </Routes>
    </Router>
  );
};

export default App;