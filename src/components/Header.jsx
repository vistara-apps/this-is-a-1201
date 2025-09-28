import React from 'react';
import { Download, Palette } from 'lucide-react';

export function Header({ onExport }) {
  return (
    <header className="bg-surface border-b border-border px-4 py-3 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          <Palette className="w-6 h-6 text-accent" />
          <h1 className="text-xl font-semibold text-text">PixelFlow Canvas</h1>
        </div>
        <span className="text-sm text-text/60 hidden sm:inline">
          Effortless digital drawing and design
        </span>
      </div>
      
      <button
        onClick={onExport}
        className="flex items-center space-x-2 bg-accent text-white px-4 py-2 rounded-md hover:bg-accent/90 transition-colors"
      >
        <Download className="w-4 h-4" />
        <span className="hidden sm:inline">Export PNG</span>
        <span className="sm:hidden">Export</span>
      </button>
    </header>
  );
}