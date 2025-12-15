import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../store/ThemeContext';

const CHAT_HEAD_SIZE = 60;
const MARGIN = 16;
const SNAP_THRESHOLD = 50;

const FloatingChatHead: React.FC = () => {
  const { toggleChat, isChatOpen } = useTheme();
  const [position, setPosition] = useState({ x: window.innerWidth - CHAT_HEAD_SIZE - MARGIN, y: window.innerHeight * 0.7 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const currentPosRef = useRef({ x: 0, y: 0 });
  
  // Update ref when state changes to keep them in sync for event handlers
  useEffect(() => {
    currentPosRef.current = position;
  }, [position]);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - currentPosRef.current.x,
      y: e.clientY - currentPosRef.current.y,
      time: Date.now()
    };
    
    // Capture pointer to track outside window
    (e.target as Element).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !dragStartRef.current) return;
    
    e.preventDefault();
    const newX = e.clientX - dragStartRef.current.x;
    const newY = e.clientY - dragStartRef.current.y;
    
    // Constrain to screen
    const maxX = window.innerWidth - CHAT_HEAD_SIZE;
    const maxY = window.innerHeight - CHAT_HEAD_SIZE;
    
    // Using refs for 60fps performance would be better, but state is acceptable for simple UI
    setPosition({
      x: Math.min(Math.max(0, newX), maxX),
      y: Math.min(Math.max(0, newY), maxY)
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging || !dragStartRef.current) return;
    
    setIsDragging(false);
    (e.target as Element).releasePointerCapture(e.pointerId);
    
    const dragDuration = Date.now() - dragStartRef.current.time;
    const movedDistance = Math.sqrt(
      Math.pow((e.clientX - dragStartRef.current.x) - currentPosRef.current.x, 2) + 
      Math.pow((e.clientY - dragStartRef.current.y) - currentPosRef.current.y, 2)
    );

    // If it was a quick tap without much movement, toggle chat
    if (dragDuration < 200 && movedDistance < 5) {
       toggleChat();
       return;
    }

    // Snap logic
    const screenWidth = window.innerWidth;
    const midPoint = screenWidth / 2;
    const currentX = currentPosRef.current.x;
    
    let targetX;
    if (currentX + CHAT_HEAD_SIZE / 2 < midPoint) {
      targetX = MARGIN; // Snap Left
    } else {
      targetX = screenWidth - CHAT_HEAD_SIZE - MARGIN; // Snap Right
    }

    setPosition(prev => ({ ...prev, x: targetX }));
  };

  // Hide chathead when chat overlay is open? Or keep it visible?
  // Use requirement says: "Close overlay -> returns to floating chathead".
  // Let's dim it or move it when open.
  
  return (
    <div 
      className={`fixed z-[100] touch-none select-none flex items-center justify-center cursor-move transition-all ${isDragging ? 'scale-110 shadow-2xl duration-75' : 'scale-100 shadow-lg duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)]'}`}
      style={{ 
        left: position.x, 
        top: position.y,
        width: CHAT_HEAD_SIZE,
        height: CHAT_HEAD_SIZE,
        opacity: isChatOpen ? 0 : 1, // Hide when chat is fully open, or strictly follow "Chathead remains visible"
        // If we want it visible while chat is open, we remove opacity 0. 
        // But usually overlay covers it. Let's hide it for cleaner UI when full chat is open.
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
    >
      <div className="relative w-full h-full">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-primary/30 rounded-full blur-md animate-pulse"></div>
        
        {/* Main Bubble */}
        <div className="relative w-full h-full rounded-full bg-surface-dark border-2 border-primary/50 overflow-hidden shadow-2xl backdrop-blur-sm">
           <img 
             alt="ChatHead" 
             className="w-full h-full object-cover pointer-events-none" 
             src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd8rPsAkaj1rOgTsHnP3C5xumHd4mydQzCXX4pPcHlzBVW3tfcfHMWLqjKcU3BKba0yaYky3WRJHdeGI6qxJxn18tcEvlNyeTnk2J1fDeTRhsMAZmgkJFMpvEQeu031kOCBaL8SW8sM27JWXwipFRDwSCkDpM4kSt1ul6mp39XSjl2C_YPpW2IHcxpCTrmSyq2PlSPkB39ChPI5o6KAWutdRl4iq9zNEQY1shPKRMmL5EGB67cV4o3aE7-FTzFc_rNQBDixejgXQeT"
           />
        </div>
        
        {/* Status Dot */}
        <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-background-dark rounded-full shadow-sm"></div>
      </div>
    </div>
  );
};

export default FloatingChatHead;