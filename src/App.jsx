import React from 'react';
import { DrawingCanvas } from './components/DrawingCanvas';
import { Toolbar } from './components/Toolbar';
import { Header } from './components/Header';
import { useDrawingState } from './hooks/useDrawingState';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

function App() {
  const drawingState = useDrawingState();
  
  useKeyboardShortcuts({
    onUndo: drawingState.undo,
    onRedo: drawingState.redo,
    onClear: drawingState.clearCanvas,
    onExport: drawingState.exportCanvas,
  });

  return (
    <div className="h-screen bg-bg flex flex-col overflow-hidden no-select">
      <Header onExport={drawingState.exportCanvas} />
      
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Toolbar */}
        <div className="lg:w-72 border-b lg:border-b-0 lg:border-r border-border bg-surface">
          <Toolbar
            brushSettings={drawingState.brushSettings}
            onBrushSettingsChange={drawingState.setBrushSettings}
            currentTool={drawingState.currentTool}
            onToolChange={drawingState.setCurrentTool}
            onUndo={drawingState.undo}
            onRedo={drawingState.redo}
            onClear={drawingState.clearCanvas}
            canUndo={drawingState.canUndo}
            canRedo={drawingState.canRedo}
          />
        </div>

        {/* Canvas Area */}
        <div className="flex-1 overflow-hidden">
          <DrawingCanvas
            brushSettings={drawingState.brushSettings}
            currentTool={drawingState.currentTool}
            onStrokeComplete={drawingState.addStroke}
            canvasRef={drawingState.canvasRef}
          />
        </div>
      </div>
    </div>
  );
}

export default App;