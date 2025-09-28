import { useEffect, useRef } from 'react';

export function useCanvasDrawing({ canvasRef, brushSettings, currentTool, onStrokeComplete }) {
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const currentStrokeRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrame = null;

    const getPointerPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - rect.left) * (canvas.width / rect.width),
        y: (e.clientY - rect.top) * (canvas.height / rect.height),
        pressure: e.pressure || 0.5
      };
    };

    const startDrawing = (e) => {
      e.preventDefault();
      isDrawingRef.current = true;
      
      const point = getPointerPos(e);
      lastPointRef.current = point;
      currentStrokeRef.current = [point];

      // Set up drawing context
      ctx.globalCompositeOperation = currentTool === 'eraser' ? 'destination-out' : 'source-over';
      ctx.strokeStyle = currentTool === 'eraser' ? 'rgba(0,0,0,1)' : brushSettings.color;
      ctx.lineWidth = brushSettings.size;
      ctx.globalAlpha = currentTool === 'eraser' ? 1 : brushSettings.opacity;

      // Start path
      ctx.beginPath();
      ctx.moveTo(point.x, point.y);
    };

    const draw = (e) => {
      if (!isDrawingRef.current) return;
      e.preventDefault();

      const point = getPointerPos(e);
      currentStrokeRef.current.push(point);

      // Use quadratic curves for smoother lines
      if (lastPointRef.current) {
        const midPoint = {
          x: (lastPointRef.current.x + point.x) / 2,
          y: (lastPointRef.current.y + point.y) / 2
        };

        ctx.quadraticCurveTo(lastPointRef.current.x, lastPointRef.current.y, midPoint.x, midPoint.y);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(midPoint.x, midPoint.y);
      }

      lastPointRef.current = point;
    };

    const stopDrawing = (e) => {
      if (!isDrawingRef.current) return;
      e.preventDefault();
      
      isDrawingRef.current = false;
      lastPointRef.current = null;

      // Finish the stroke
      ctx.stroke();
      
      // Create stroke object
      const stroke = {
        points: [...currentStrokeRef.current],
        color: brushSettings.color,
        size: brushSettings.size,
        opacity: brushSettings.opacity,
        type: currentTool
      };

      onStrokeComplete(stroke);
      currentStrokeRef.current = [];
    };

    // Mouse events
    canvas.addEventListener('pointerdown', startDrawing);
    canvas.addEventListener('pointermove', draw);
    canvas.addEventListener('pointerup', stopDrawing);
    canvas.addEventListener('pointerleave', stopDrawing);

    // Prevent scrolling when touching the canvas
    document.body.addEventListener('touchstart', (e) => {
      if (e.target === canvas) e.preventDefault();
    }, { passive: false });

    document.body.addEventListener('touchend', (e) => {
      if (e.target === canvas) e.preventDefault();
    }, { passive: false });

    document.body.addEventListener('touchmove', (e) => {
      if (e.target === canvas) e.preventDefault();
    }, { passive: false });

    return () => {
      canvas.removeEventListener('pointerdown', startDrawing);
      canvas.removeEventListener('pointermove', draw);
      canvas.removeEventListener('pointerup', stopDrawing);
      canvas.removeEventListener('pointerleave', stopDrawing);
      
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [brushSettings, currentTool, onStrokeComplete]);
}