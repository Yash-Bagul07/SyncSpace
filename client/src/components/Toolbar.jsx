import React from 'react';

const Toolbar = ({ 
  color, 
  setColor, 
  strokeWidth, 
  setStrokeWidth, 
  tool, 
  setTool, 
  onClear, 
  onUndo, 
  onRedo, 
  onDownload,
  roomId,
  userCount
}) => {
  return (
    <div className="fixed top-0 left-0 right-0 h-[72px] bg-white border-b border-gray-200 px-4 flex items-center justify-between z-50 shadow-sm">
      
      {/* Left: Branding & Room Info */}
      <div className="flex items-center gap-4">
        <div className="bg-indigo-600 text-white p-2 rounded-lg font-bold text-lg">
          SS
        </div>
        <div className="flex flex-col">
          <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Room Code</span>
          <span className="font-mono font-medium text-gray-700 select-all">{roomId}</span>
        </div>
        <div className="h-8 w-px bg-gray-200 mx-2 hidden sm:block"></div>
        <div className="hidden sm:flex items-center gap-2 text-gray-500 text-sm">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          {userCount} Online
        </div>
      </div>

      {/* Center: Tools */}
      <div className="flex items-center gap-2 bg-gray-50 p-1.5 rounded-xl border border-gray-200">
        
        {/* Pencil */}
        <button
          className={`p-2 rounded-lg transition-colors ${tool === 'pencil' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:bg-gray-200'}`}
          onClick={() => setTool('pencil')}
          title="Pencil"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
        </button>

        {/* Rectangle */}
        <button
          className={`p-2 rounded-lg transition-colors ${tool === 'rect' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:bg-gray-200'}`}
          onClick={() => setTool('rect')}
          title="Rectangle"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect></svg>
        </button>

        {/* Circle */}
        <button
          className={`p-2 rounded-lg transition-colors ${tool === 'circle' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:bg-gray-200'}`}
          onClick={() => setTool('circle')}
          title="Circle"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle></svg>
        </button>

        {/* Eraser */}
        <button
          className={`p-2 rounded-lg transition-colors ${tool === 'eraser' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:bg-gray-200'}`}
          onClick={() => setTool('eraser')}
          title="Eraser"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"></path><path d="M22 21H7"></path><path d="m5 11 9 9"></path></svg>
        </button>

        <div className="w-px h-6 bg-gray-300 mx-1"></div>

        {/* Color Picker */}
        <input 
          type="color" 
          value={color} 
          onChange={(e) => setColor(e.target.value)}
          className="w-8 h-8 rounded cursor-pointer border-0 p-0 overflow-hidden"
          title="Color"
        />

        {/* Stroke Width */}
        <select 
          value={strokeWidth} 
          onChange={(e) => setStrokeWidth(parseInt(e.target.value))}
          className="h-8 bg-transparent text-sm font-medium text-gray-600 focus:outline-none cursor-pointer"
          title="Stroke Width"
        >
          <option value={2}>Thin</option>
          <option value={5}>Medium</option>
          <option value={10}>Bold</option>
        </select>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        
        {/* Undo */}
        <button onClick={onUndo} className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition" title="Undo">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7v6h6"></path><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"></path></svg>
        </button>

        {/* Redo */}
        <button onClick={onRedo} className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition" title="Redo">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 7v6h-6"></path><path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3L21 13"></path></svg>
        </button>

        {/* Download Image (New Button) */}
        <button onClick={onDownload} className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition" title="Download Image">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
        </button>

        <div className="w-px h-6 bg-gray-300 mx-1"></div>

        {/* Clear */}
        <button onClick={onClear} className="px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-sm font-medium transition">
          Clear
        </button>
      </div>
    </div>
  );
};

export default Toolbar;