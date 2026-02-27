import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const RoomJoin = () => {
  const [roomCode, setRoomCode] = useState("");
  const [userName, setUserName] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleJoin = (e) => {
    e.preventDefault();
    if (!userName.trim()) {
      setError("Please enter your name first.");
      return;
    }
    if (roomCode.length < 4) {
      setError("Room code is too short.");
      return;
    }
    navigate(`/room/${roomCode}`, { state: { userName } });
  };

  const handleCreate = () => {
    if (!userName.trim()) {
      setError("Please enter your name to create a room.");
      return;
    }
    const newCode = Math.random().toString(36).substring(2, 8);
    navigate(`/room/${newCode}`, { state: { userName } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-100">
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
            SyncSpace
          </h1>
          <p className="text-gray-500 font-medium">Real-time collaboration made simple.</p>
        </div>

        <form onSubmit={handleJoin} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Your Name</label>
            {/* Added 'text-black' explicitly here */}
            <input
              type="text"
              placeholder="e.g. Vedant"
              value={userName}
              onChange={(e) => { setUserName(e.target.value); setError(""); }}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Room Code</label>
            {/* Added 'text-black' explicitly here */}
            <input
              type="text"
              placeholder="Paste code here"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all font-medium"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm font-medium text-center bg-red-50 py-2 rounded">⚠️ {error}</p>
          )}

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-lg transition-all transform active:scale-95">
            Join Room
          </button>
        </form>

        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-200"></div>
          <span className="px-4 text-gray-400 text-sm font-medium">OR</span>
          <div className="flex-grow border-t border-gray-200"></div>
        </div>

        <button onClick={handleCreate} className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-3 rounded-lg shadow-lg transition-all transform active:scale-95">
          🚀 Start New Session
        </button>
      </div>
    </div>
  );
};

export default RoomJoin;