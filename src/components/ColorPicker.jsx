import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const PRESET_COLORS = [
  '#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff',
  '#ffff00', '#ff00ff', '#00ffff', '#ff8000', '#8000ff',
  '#808080', '#800000', '#008000', '#000080', '#808000',
  '#800080', '#008080', '#c0c0c0', '#ff4444', '#44ff44'
];

export function ColorPicker({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-2">
      {/* Current Color Display */}
      <div className="flex items-center space-x-2">
        <div
          className="w-12 h-12 rounded-md border-2 border-border shadow-sm cursor-pointer"
          style={{ backgroundColor: value }}
          onClick={() => setIsOpen(!isOpen)}
        />
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-10 rounded-md border border-border cursor-pointer"
        />
      </div>

      {/* Preset Colors */}
      <div className="grid grid-cols-5 gap-1">
        {PRESET_COLORS.map((color) => (
          <button
            key={color}
            className={`w-8 h-8 rounded border-2 transition-all hover:scale-110 ${
              value === color ? 'border-accent' : 'border-border'
            }`}
            style={{ backgroundColor: color }}
            onClick={() => onChange(color)}
            title={color}
          />
        ))}
      </div>
    </div>
  );
}