import io from 'socket.io-client';

let socket;

export const getSocket = () => {
  if (!socket) {
    const url = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
    
    socket = io(url, {
      transports: ['websocket'], 
    });
  }
  return socket;
};