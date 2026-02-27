import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from "react";
import { Stage, Layer, Line, Rect, Circle } from "react-konva"; 

const BoardKonva = forwardRef(({ socket, roomId, color, strokeWidth, tool }, ref) => {
  const [lines, setLines] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const isDrawing = useRef(false);
  const currentShapeId = useRef(null);
  const startPos = useRef({ x: 0, y: 0 }); 
  
  const stageRef = useRef(null);

  useImperativeHandle(ref, () => ({
    handleUndo: () => socket.emit("undo", { roomId }),
    handleRedo: () => {
      if (redoStack.length === 0) return;
      const shapeToRestore = redoStack[redoStack.length - 1];
      setRedoStack((prev) => prev.slice(0, -1));
      socket.emit("draw:line", { roomId, line: shapeToRestore });
      setLines((prev) => [...prev, shapeToRestore]);
    },
    handleExport: () => {
      if (!stageRef.current) return;
      
      const uri = stageRef.current.toDataURL({
         pixelRatio: 2 
      });

      const link = document.createElement('a');
      link.download = `whiteboard-${Date.now()}.png`;
      link.href = uri;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }));

  // --- SOCKET LISTENERS ---
  useEffect(() => {
    if (!socket) return;
    const handleInit = (data) => setLines(data);
    const handleRemoteStart = (shape) => setLines((prev) => [...prev, shape]);
    const handleRemoteMove = (payload) => {
        setLines((prev) => prev.map((item) => {
            if (item.id !== payload.id) return item;
            if (item.tool === 'pencil' || item.tool === 'eraser') {
                return { ...item, points: [...item.points, payload.point.x, payload.point.y] };
            } else if (item.tool === 'rect') {
                return { ...item, width: payload.width, height: payload.height };
            } else if (item.tool === 'circle') {
                return { ...item, radius: payload.radius };
            }
            return item;
        }));
    };
    const handleRemoteLine = (shape) => {
        setLines(prev => {
            if (prev.find(l => l.id === shape.id)) return prev;
            setRedoStack([]); 
            return [...prev, shape];
        });
    };
    const handleUndoAction = () => {
      setLines((prev) => {
        if (prev.length === 0) return prev;
        const lastItem = prev[prev.length - 1];
        setRedoStack((stack) => [...stack, lastItem]);
        return prev.slice(0, -1);
      });
    };
    const handleClear = () => { setLines([]); setRedoStack([]); };

    socket.on("board:init", handleInit);
    socket.on("draw-start", handleRemoteStart);
    socket.on("draw-move", handleRemoteMove);
    socket.on("draw:line", handleRemoteLine);
    socket.on("undo-action", handleUndoAction);
    socket.on("clear-canvas", handleClear);
    socket.emit("join-room", roomId);

    return () => {
      socket.off("board:init", handleInit);
      socket.off("draw-start", handleRemoteStart);
      socket.off("draw-move", handleRemoteMove);
      socket.off("draw:line", handleRemoteLine);
      socket.off("undo-action", handleUndoAction);
      socket.off("clear-canvas", handleClear);
    };
  }, [socket, roomId]);

  // --- MOUSE HANDLERS ---
  const handlePointerDown = (e) => {
    isDrawing.current = true;
    const pos = e.target.getStage().getPointerPosition();
    startPos.current = { x: pos.x, y: pos.y };
    const uniqueId = `shape-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    currentShapeId.current = uniqueId;
    setRedoStack([]); 
    let newShape;
    if (tool === 'pencil' || tool === 'eraser') {
        newShape = { id: uniqueId, tool: tool, points: [pos.x, pos.y], color: tool === 'eraser' ? '#ffffff' : color, strokeWidth: strokeWidth };
    } else if (tool === 'rect') {
        newShape = { id: uniqueId, tool: 'rect', x: pos.x, y: pos.y, width: 0, height: 0, color: color, strokeWidth: strokeWidth };
    } else if (tool === 'circle') {
        newShape = { id: uniqueId, tool: 'circle', x: pos.x, y: pos.y, radius: 0, color: color, strokeWidth: strokeWidth };
    }
    if (newShape) {
        setLines((prev) => [...prev, newShape]);
        socket.emit("draw-start", { roomId, ...newShape }); 
    }
  };

  const handlePointerMove = (e) => {
    if (!isDrawing.current) return;
    const pos = e.target.getStage().getPointerPosition();
    const id = currentShapeId.current;
    setLines((prev) => prev.map((item) => {
        if (item.id !== id) return item;
        if (tool === 'pencil' || tool === 'eraser') {
            return { ...item, points: [...item.points, pos.x, pos.y] };
        } else if (tool === 'rect') {
            return { ...item, width: pos.x - startPos.current.x, height: pos.y - startPos.current.y };
        } else if (tool === 'circle') {
            const dx = pos.x - startPos.current.x;
            const dy = pos.y - startPos.current.y;
            const radius = Math.sqrt(dx * dx + dy * dy);
            return { ...item, radius: radius };
        }
        return item;
    }));
    if (tool === 'pencil' || tool === 'eraser') {
        socket.emit("draw-move", { roomId, id, point: { x: pos.x, y: pos.y } });
    } else if (tool === 'rect') {
        socket.emit("draw-move", { roomId, id, width: pos.x - startPos.current.x, height: pos.y - startPos.current.y });
    } else if (tool === 'circle') {
        socket.emit("draw-move", { roomId, id, radius: Math.sqrt(dx * dx + dy * dy) });
    }
  };

  const handlePointerUp = () => {
    if (!isDrawing.current) return;
    isDrawing.current = false;
    const shapeToSave = lines.find(l => l.id === currentShapeId.current);
    if(shapeToSave) socket.emit("draw:line", { roomId, line: shapeToSave });
  };

  return (
    <div className="absolute inset-0 bg-white">
      <Stage
        ref={stageRef}
        width={window.innerWidth}
        height={window.innerHeight}
        onMouseDown={handlePointerDown}
        onMouseMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onTouchStart={handlePointerDown}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
      >
        <Layer>
          {lines.map((item, i) => {
            if (item.tool === 'pencil' || item.tool === 'eraser') {
                return <Line key={item.id} points={item.points} stroke={item.color} strokeWidth={item.strokeWidth} tension={0.5} lineCap="round" lineJoin="round" globalCompositeOperation={item.tool === 'eraser' ? 'destination-out' : 'source-over'} />;
            } else if (item.tool === 'rect') {
                return <Rect key={item.id} x={item.x} y={item.y} width={item.width} height={item.height} stroke={item.color} strokeWidth={item.strokeWidth} />;
            } else if (item.tool === 'circle') {
                return <Circle key={item.id} x={item.x} y={item.y} radius={item.radius} stroke={item.color} strokeWidth={item.strokeWidth} />;
            }
            return null;
          })}
        </Layer>
      </Stage>
    </div>
  );
});

export default BoardKonva;