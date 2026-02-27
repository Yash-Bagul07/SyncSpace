import React, { useEffect, useState } from 'react';

const UserCursors = ({ socket, roomId, userName, color }) => {
  const [cursors, setCursors] = useState({});

  useEffect(() => {
    if (!socket) return;

    const handleMouseMove = (e) => {
      socket.emit('cursor-move', {
        roomId,
        userId: socket.id,
        userName: userName || "Anonymous",
        color: color || "#000",
        x: e.clientX,
        y: e.clientY
      });
    };

    // Throttle helper
    const throttledMove = throttle(handleMouseMove, 50);
    window.addEventListener('mousemove', throttledMove);

    // RECEIVE POS
    const handleRemoteMove = (data) => {
      if (data.userId === socket.id) return;
      setCursors((prev) => ({ ...prev, [data.userId]: data }));
    };

    // REMOVE USER
    const handleUserDisconnected = (userId) => {
      setCursors((prev) => {
        const newCursors = { ...prev };
        delete newCursors[userId];
        return newCursors;
      });
    };

    socket.on('cursor-move', handleRemoteMove);
    socket.on('user_disconnected', handleUserDisconnected);

    return () => {
      window.removeEventListener('mousemove', throttledMove);
      socket.off('cursor-move', handleRemoteMove);
      socket.off('user_disconnected', handleUserDisconnected);
    };
  }, [socket, roomId, userName, color]);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {Object.entries(cursors).map(([userId, cursor]) => (
        <div key={userId} className="absolute transition-transform duration-100" style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill={cursor.color} stroke="white" strokeWidth="2">
            <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L6.35 2.85a.5.5 0 0 0-.85.36z" />
          </svg>
          <div className="ml-4 -mt-2 px-2 py-1 rounded-full text-xs font-bold text-white shadow-md bg-black">
            {cursor.userName}
          </div>
        </div>
      ))}
    </div>
  );
};

function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

export default UserCursors;