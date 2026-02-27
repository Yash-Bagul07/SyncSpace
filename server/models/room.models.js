import mongoose from 'mongoose';

const RoomSchema = new mongoose.Schema({
  roomId: { type: String, required: true, unique: true },
  drawingData: { type: Array, default: [] }, // Stores the lines/shapes
  lastActivity: { type: Date, default: Date.now }
});

const Room = mongoose.model('Room', RoomSchema);
export default Room;