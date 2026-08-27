import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Split, Sparkles, History, RotateCw, ExternalLink } from 'lucide-react';
import { DevicePresetId } from '../types';
import { DEVICE_PRESETS } from './HeaderBar';

interface DiffCurtainViewProps {
  leftUrl: string;
  rightUrl: string;
  leftRefreshKey: number;
  rightRefreshKey: number;
  onReloadBoth: () => void;
  isDarkTheme: boolean;
  devicePreset: DevicePresetId;
}

export const DiffCurtainView: React.FC<DiffCurtainViewProps> = ({
  leftUrl,
  rightUrl,
  leftRefreshKey,
  rightRefreshKey,
  onReloadBoth,
  isDarkTheme,
  devicePreset,
}) => {
  const [curtainPos, setCurtainPos] = useState(50); // percentage 0 to 100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleTouchStart = () => {
    setIsDragging(true);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    let pos = ((e.clientX - rect.left) / rect.width) * 100;
    pos = Math.max(2, Math.min(98, pos));
    setCurtainPos(pos);
  }, [isDragging]);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging || !containerRef.current || !e.touches[0]) return;
    const touch = e.touches[0];
    const rect = containerRef.current.getBoundingClientRect();
    let pos = ((touch.clientX - rect.left) / rect.width) * 100;
    pos = Math.max(2, Math.min(98, pos));
    setCurtainPos(pos);
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  const activePreset = DEVICE_PRESETS.find(p => p.id === devicePreset) || DEVICE_PRESETS[0];
  const isConstrained = activePreset.width !== null;

  return (
    <div className={`flex flex-col h-full w-full select-none overflow-hidden ${
      isDarkTheme ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-800'
    }`}>
      {/* Sub-header for Curtain Controls */}
      <div className={`px-4 py-2 border-b flex items-center justify-between gap-3 text-xs shrink-0 ${
        isDarkTheme ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-500 font-semibold">
            <Split className="w-3.5 h-3.5" />
            <span>Interactive Diff Curtain</span>
          </div>
          <span className="text-slate-400 hidden sm:inline">
            Drag the center slider across to inspect pixel alignment and visual differences
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-[11px] font-mono">
            <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500 font-semibold">
              Old: {curtainPos.toFixed(0)}%
            </span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-semibold">
              New: {(100 - curtainPos).toFixed(0)}%
            </span>
          </div>

          <button
            onClick={() => setCurtainPos(50)}
            className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors font-medium text-[11px]"
          >
            Reset Center
          </button>
        </div>
      </div>

      {/* Main Curtain Container */}
      <div className={`flex-1 relative flex items-center justify-center overflow-hidden p-0 ${
        isConstrained ? (isDarkTheme ? 'bg-slate-900/50 p-4' : 'bg-slate-200/50 p-4') : ''
      }`}>
        {/* Ghost drag shield overlay when dragging */}
        {isDragging && (
          <div className="absolute inset-0 z-50 cursor-col-resize select-none bg-transparent" />
        )}

        <div 
          ref={containerRef}
          className={`relative h-full w-full overflow-hidden ${
            isConstrained 
              ? 'rounded-xl shadow-2xl border-4 border-slate-800 dark:border-slate-700 bg-white dark:bg-slate-900' 
              : ''
          }`}
          style={{
            maxWidth: activePreset.width ? `${activePreset.width}px` : '100%',
            maxHeight: activePreset.height ? `${activePreset.height}px` : '100%',
          }}
        >
          {/* Base Layer: Right (New) Application */}
          <div className="absolute inset-0 w-full h-full">
            <iframe
              key={`right-${rightRefreshKey}`}
              src={rightUrl}
              title="Right (New) Application"
              className={`w-full h-full border-0 ${isDarkTheme ? 'bg-slate-950' : 'bg-white'}`}
              sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-modals allow-downloads"
            />
            {/* Top Right Floating Badge */}
            <div className="absolute top-3 right-3 pointer-events-none z-10">
              <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-600 text-white shadow-md flex items-center gap-1.5 backdrop-blur-xs">
                <Sparkles className="w-3.5 h-3.5" />
                Right (New)
              </span>
            </div>
          </div>

          {/* Top Layer: Left (Old) Application clipped to curtainPos */}
          <div 
            className="absolute inset-0 w-full h-full overflow-hidden"
            style={{
              clipPath: `polygon(0% 0%, ${curtainPos}% 0%, ${curtainPos}% 100%, 0% 100%)`,
            }}
          >
            <iframe
              key={`left-${leftRefreshKey}`}
              src={leftUrl}
              title="Left (Old) Application"
              className={`w-full h-full border-0 ${isDarkTheme ? 'bg-slate-950' : 'bg-white'}`}
              sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-modals allow-downloads"
            />
            {/* Top Left Floating Badge */}
            <div className="absolute top-3 left-3 pointer-events-none z-10">
              <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-600 text-white shadow-md flex items-center gap-1.5 backdrop-blur-xs">
                <History className="w-3.5 h-3.5" />
                Left (Old)
              </span>
            </div>
          </div>

          {/* Draggable Vertical Curtain Handle */}
          <div
            id="curtain-slider-handle"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            className="absolute top-0 bottom-0 z-30 cursor-col-resize flex items-center justify-center"
            style={{
              left: `${curtainPos}%`,
              transform: 'translateX(-50%)',
            }}
          >
            {/* Vertical Line */}
            <div className="w-0.5 h-full bg-white shadow-[0_0_8px_rgba(0,0,0,0.6)]" />

            {/* Circular Thumb Handle */}
            <div className="absolute w-8 h-8 rounded-full bg-indigo-600 text-white shadow-xl border-2 border-white flex items-center justify-center transition-transform hover:scale-110 active:scale-95">
              <Split className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
