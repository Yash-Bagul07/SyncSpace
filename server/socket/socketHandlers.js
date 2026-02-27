import Room from "../models/room.models.js";

const roomUsers = {}; 

export const socketHandlers = (io) => {
  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    socket.on("join-room", async (roomId) => {
      if (!roomId) return;

      if (socket.roomId && socket.roomId !== roomId) {
        socket.leave(socket.roomId);
        if (roomUsers[socket.roomId]) {
          roomUsers[socket.roomId].delete(socket.id);
          io.to(socket.roomId).emit("user-count", roomUsers[socket.roomId].size);
          if (roomUsers[socket.roomId].size === 0) delete roomUsers[socket.roomId];
        }
      }

      // Join new room
      socket.join(roomId);
      socket.roomId = roomId;

      roomUsers[roomId] = roomUsers[roomId] || new Set();
      roomUsers[roomId].add(socket.id);

      io.to(roomId).emit("user-count", roomUsers[roomId].size);
      
      try {
        const room = await Room.findOne({ roomId }).lean().exec();
        if (room?.drawingData?.length > 0) {
          socket.emit("board:init", room.drawingData);
        }
      } catch (err) {
        console.error("Error loading room data:", err.message);
      }
    });

    socket.on("draw-start", (payload) => {
      const { roomId } = payload || {};
      if (roomId) socket.to(roomId).emit("draw-start", payload);
    });

    socket.on("draw-move", (payload) => {
      const { roomId } = payload || {};
      if (roomId) socket.to(roomId).emit("draw-move", payload);
    });

    socket.on("draw-end", (payload) => {
      const { roomId } = payload || {};
      if (roomId) socket.to(roomId).emit("draw-end", payload);
    });

    socket.on("cursor-move", (payload) => {
      const { roomId } = payload || {};
      if (roomId) {
        socket.to(roomId).emit("cursor-move", payload);
      }
    });

    socket.on("undo", async ({ roomId }) => {
      if (!roomId) return;
      io.to(roomId).emit("undo-action");

      try {
        const room = await Room.findOne({ roomId });
        if (room && room.drawingData && room.drawingData.length > 0) {
          room.drawingData.pop();
          room.lastActivity = new Date();
          await room.save();
        }
      } catch (err) {
        console.error("Undo error:", err.message);
      }
    });

    socket.on("clear-canvas", async ({ roomId }) => {
      if (!roomId) return;
      io.to(roomId).emit("clear-canvas");
      try {
        await Room.updateOne(
          { roomId },
          { $set: { drawingData: [], lastActivity: new Date() } },
          { upsert: true }
        );
      } catch (err) {
        console.error("DB Clear Error:", err.message);
      }
    });

    socket.on("draw:line", async ({ roomId, line }) => {
      if (!roomId || !line) return;
      socket.to(roomId).emit("draw:line", line);
      try {
        await Room.updateOne(
          { roomId },
          {
            $push: { drawingData: line },
            $set: { lastActivity: new Date() },
          },
          { upsert: true }
        );
      } catch (err) {
        console.error("DB Save Error:", err.message);
      }
    });

    socket.on("disconnect", () => {
      socket.broadcast.emit("user_disconnected", socket.id);

      const rid = socket.roomId;
      if (rid && roomUsers[rid]) {
        roomUsers[rid].delete(socket.id);
        const count = roomUsers[rid].size;
        io.to(rid).emit("user-count", count);
        if (count === 0) delete roomUsers[rid];
      }
      console.log("Socket disconnected:", socket.id);
    });
  });
};