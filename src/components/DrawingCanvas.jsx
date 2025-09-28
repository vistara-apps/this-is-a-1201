import React, { useEffect, useRef, useState } from 'react';
import { useCanvasDrawing } from '../hooks/useCanvasDrawing';

export function DrawingCanvas({ 
  brushSettings, 
  currentTool, 
  onStrokeComplete,
  canvasRef 
}) {
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  // Initialize canvas drawing functionality
  useCanvasDrawing({
    canvasRef,
    brushSettings,
    currentTool,
    onStrokeComplete
  });

  // Handle canvas resizing
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const { clientWidth, clientHeight } = containerRef.current;
        setDimensions({
          width: clientWidth,
          height: clientHeight
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Initialize canvas context
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.imageSmoothingEnabled = true;
    
    // Set canvas background to white
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, [dimensions]);

  const cursorClass = currentTool === 'eraser' ? 'canvas-cursor-eraser' : 'canvas-cursor-brush';

  return (
    <div ref={containerRef} className="w-full h-full bg-white relative">
      <canvas
        ref={canvasRef}
        width={dimensions.width}
        height={dimensions.height}
        className={`absolute inset-0 ${cursorClass} canvas-touch`}
        style={{
          width: dimensions.width,
          height: dimensions.height
        }}
      />
      
      {/* Canvas overlay for tool preview */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Tool size indicator could go here */}
      </div>
    </div>
  );
}