import React, { useEffect, useState, useRef } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import BoardKonva from "./BoardKonva.jsx";
import Toolbar from './Toolbar';
import UserCursors from './UserCursors';
import { getSocket } from '../socket.js';

const Whiteboard = () => {
  const { roomId } = useParams();
  const location = useLocation();
  
  const [userName, setUserName] = useState(location.state?.userName || "");
  const [isNameModalOpen, setIsNameModalOpen] = useState(!location.state?.userName);

  const [userCount, setUserCount] = useState(1);
  const [color, setColor] = useState('black');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [tool, setTool] = useState('pencil');
  const [socket, setSocket] = useState(null);
  const boardRef = useRef(null);

  const handleNameSubmit = (e) => {
      e.preventDefault();
      const nameInput = e.target.elements.nameInput.value;
      if (nameInput.trim()) {
          setUserName(nameInput);
          setIsNameModalOpen(false);
      }
  };

  useEffect(() => {
    // Initialize Socket
    const s = getSocket();
    setSocket(s);

    if (roomId) {
      s.emit('join-room', roomId);
    }

    const handleUserCount = (count) => setUserCount(count);
    s.on('user-count', handleUserCount);

    return () => {
      s.off('user-count', handleUserCount);
    };
  }, [roomId]);

  if (!socket) return <div className="flex items-center justify-center h-screen text-gray-500">Connecting to SyncSpace...</div>;

  return (
    <div className="w-screen h-screen bg-gray-50 overflow-hidden relative flex flex-col">
      
      {/* 1. TOP BAR */}
      <Toolbar
        color={color}
        setColor={setColor}
        strokeWidth={strokeWidth}
        setStrokeWidth={setStrokeWidth}
        tool={tool}
        setTool={setTool}
        onClear={() => socket.emit('clear-canvas', { roomId })}
        onUndo={() => boardRef.current?.handleUndo()}
        onRedo={() => boardRef.current?.handleRedo()}
        onDownload={() => boardRef.current?.handleExport()}
        roomId={roomId}
        userCount={userCount}
        userName={userName}
      />

      {/* 2. CANVAS AREA */}
      <div className="flex-1 relative mt-[72px]">
        <BoardKonva
          ref={boardRef}
          socket={socket}
          roomId={roomId}
          color={color}
          strokeWidth={strokeWidth}
          tool={tool}
        />
        
        <UserCursors socket={socket} roomId={roomId} userName={userName} color={color} />
      </div>

      {/* 3. NAME ENTRY MODAL (Overlay) */}
      {/* Moved here so it sits ON TOP of the whiteboard instead of replacing it */}
      {isNameModalOpen && (
          <div className="absolute inset-0 z-[100] bg-slate-900/60 backdrop-blur-md flex items-center justify-center">
              <form 
                onSubmit={handleNameSubmit} 
                className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-sm text-center border border-gray-100 transform transition-all scale-100"
              >
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">👋</span>
                  </div>
                  <h2 className="text-2xl font-bold mb-2 text-gray-800">Welcome to SyncSpace</h2>
                  <p className="text-gray-500 mb-6 text-sm">Join the collaboration by entering your name below.</p>
                  
                  <input 
                    name="nameInput" 
                    className="w-full bg-gray-50 border border-gray-300 p-3 rounded-xl mb-4 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-black font-medium transition-all" 
                    placeholder="Enter your name..." 
                    autoFocus 
                    required 
                    autoComplete="off"
                  />
                  
                  <button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    Join Room
                  </button>
              </form>
          </div>
      )}

    </div>
  );
};

export default Whiteboard;