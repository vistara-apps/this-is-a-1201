import React from 'react';
import { Brush, Eraser, Undo, Redo, Trash2, Palette } from 'lucide-react';
import { ColorPicker } from './ColorPicker';
import { Slider } from './Slider';
import { IconButton } from './IconButton';

export function Toolbar({
  brushSettings,
  onBrushSettingsChange,
  currentTool,
  onToolChange,
  onUndo,
  onRedo,
  onClear,
  canUndo,
  canRedo
}) {
  const handleColorChange = (color) => {
    onBrushSettingsChange({ ...brushSettings, color });
  };

  const handleSizeChange = (size) => {
    onBrushSettingsChange({ ...brushSettings, size });
  };

  const handleOpacityChange = (opacity) => {
    onBrushSettingsChange({ ...brushSettings, opacity });
  };

  return (
    <div className="p-4 space-y-6 h-full overflow-y-auto">
      {/* Tools */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-text/80">Tools</h3>
        <div className="grid grid-cols-2 gap-2">
          <IconButton
            icon={Brush}
            label="Brush"
            active={currentTool === 'brush'}
            onClick={() => onToolChange('brush')}
          />
          <IconButton
            icon={Eraser}
            label="Eraser"
            active={currentTool === 'eraser'}
            onClick={() => onToolChange('eraser')}
          />
        </div>
      </div>

      {/* Color */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-text/80">Color</h3>
        <ColorPicker
          value={brushSettings.color}
          onChange={handleColorChange}
        />
      </div>

      {/* Brush Settings */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-text/80">Brush Settings</h3>
        
        <div className="space-y-2">
          <label className="text-xs text-text/70">Size: {brushSettings.size}px</label>
          <Slider
            min={1}
            max={50}
            value={brushSettings.size}
            onChange={handleSizeChange}
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs text-text/70">Opacity: {Math.round(brushSettings.opacity * 100)}%</label>
          <Slider
            min={0.1}
            max={1}
            step={0.1}
            value={brushSettings.opacity}
            onChange={handleOpacityChange}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-text/80">Actions</h3>
        <div className="grid grid-cols-2 gap-2">
          <IconButton
            icon={Undo}
            label="Undo"
            onClick={onUndo}
            disabled={!canUndo}
            tooltip="Ctrl+Z"
          />
          <IconButton
            icon={Redo}
            label="Redo"
            onClick={onRedo}
            disabled={!canRedo}
            tooltip="Ctrl+Y"
          />
        </div>
        <IconButton
          icon={Trash2}
          label="Clear Canvas"
          onClick={onClear}
          variant="danger"
          tooltip="Ctrl+N"
          className="w-full"
        />
      </div>

      {/* Keyboard Shortcuts */}
      <div className="space-y-2 pt-4 border-t border-border">
        <h3 className="text-xs font-semibold text-text/60">Shortcuts</h3>
        <div className="text-xs text-text/50 space-y-1">
          <div>Ctrl+Z: Undo</div>
          <div>Ctrl+Y: Redo</div>
          <div>Ctrl+N: Clear</div>
          <div>Ctrl+E: Export</div>
        </div>
      </div>
    </div>
  );
}