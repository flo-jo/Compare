import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GripVertical, GripHorizontal } from 'lucide-react';
import { DevicePresetId } from '../types';
import { AppPane } from './AppPane';

interface SplitViewProps {
  orientation: 'horizontal' | 'vertical';
  leftUrl: string;
  rightUrl: string;
  onChangeLeftUrl: (url: string) => void;
  onChangeRightUrl: (url: string) => void;
  leftRefreshKey: number;
  rightRefreshKey: number;
  onReloadLeft: () => void;
  onReloadRight: () => void;
  leftZoom: number;
  rightZoom: number;
  onChangeLeftZoom: (zoom: number) => void;
  onChangeRightZoom: (zoom: number) => void;
  splitRatio: number; // 0.1 to 0.9 (e.g. 0.5 for 50/50)
  setSplitRatio: (ratio: number) => void;
  isDarkTheme: boolean;
  devicePreset: DevicePresetId;
  onSoloLeft: () => void;
  onSoloRight: () => void;
}

export const SplitView: React.FC<SplitViewProps> = ({
  orientation,
  leftUrl,
  rightUrl,
  onChangeLeftUrl,
  onChangeRightUrl,
  leftRefreshKey,
  rightRefreshKey,
  onReloadLeft,
  onReloadRight,
  leftZoom,
  rightZoom,
  onChangeLeftZoom,
  onChangeRightZoom,
  splitRatio,
  setSplitRatio,
  isDarkTheme,
  devicePreset,
  onSoloLeft,
  onSoloRight,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const isHorizontal = orientation === 'horizontal';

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
    let ratio: number;
    if (isHorizontal) {
      ratio = (e.clientX - rect.left) / rect.width;
    } else {
      ratio = (e.clientY - rect.top) / rect.height;
    }
    // Clamp between 15% and 85%
    ratio = Math.max(0.15, Math.min(0.85, ratio));
    setSplitRatio(ratio);
  }, [isDragging, isHorizontal, setSplitRatio]);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging || !containerRef.current || !e.touches[0]) return;
    const touch = e.touches[0];
    const rect = containerRef.current.getBoundingClientRect();
    let ratio: number;
    if (isHorizontal) {
      ratio = (touch.clientX - rect.left) / rect.width;
    } else {
      ratio = (touch.clientY - rect.top) / rect.height;
    }
    ratio = Math.max(0.15, Math.min(0.85, ratio));
    setSplitRatio(ratio);
  }, [isDragging, isHorizontal, setSplitRatio]);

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

  const leftPercent = (splitRatio * 100).toFixed(1);
  const rightPercent = ((1 - splitRatio) * 100).toFixed(1);

  return (
    <div 
      ref={containerRef}
      className={`relative w-full h-full flex overflow-hidden select-none ${
        isHorizontal ? 'flex-row' : 'flex-col'
      }`}
    >
      {/* Ghost overlay to capture mouse events when dragging over iframes */}
      {isDragging && (
        <div className="absolute inset-0 z-50 cursor-col-resize select-none bg-transparent" />
      )}

      {/* Left / Top Pane */}
      <div 
        className="h-full overflow-hidden transition-none"
        style={{
          width: isHorizontal ? `${splitRatio * 100}%` : '100%',
          height: isHorizontal ? '100%' : `${splitRatio * 100}%`,
        }}
      >
        <AppPane
          id="pane-left"
          side="left"
          title="Left (Old)"
          badgeLabel="Left (Old)"
          badgeColor="amber"
          url={leftUrl}
          onChangeUrl={onChangeLeftUrl}
          onReload={onReloadLeft}
          refreshKey={leftRefreshKey}
          zoom={leftZoom}
          onChangeZoom={onChangeLeftZoom}
          isDarkTheme={isDarkTheme}
          devicePreset={devicePreset}
          onToggleSolo={onSoloLeft}
        />
      </div>

      {/* Interactive Divider Handle */}
      <div
        id="split-divider-handle"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        className={`relative shrink-0 flex items-center justify-center group z-20 transition-colors ${
          isHorizontal 
            ? 'w-2 cursor-col-resize hover:w-2.5 hover:bg-indigo-500/20' 
            : 'h-2 cursor-row-resize hover:h-2.5 hover:bg-indigo-500/20'
        } ${
          isDarkTheme 
            ? 'bg-slate-800 border-slate-700/80' 
            : 'bg-slate-200/90 border-slate-300'
        } ${isDragging ? 'bg-indigo-500/30' : ''}`}
      >
        {/* Split Pill Badge on Hover/Drag */}
        <div className={`absolute z-30 pointer-events-none transition-opacity duration-150 ${
          isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}>
          <div className="px-2 py-1 rounded-full bg-slate-900 text-white text-[10px] font-mono shadow-lg border border-slate-700 whitespace-nowrap flex items-center gap-1.5">
            <span className="text-amber-400 font-semibold">{leftPercent}%</span>
            <span className="text-slate-500">:</span>
            <span className="text-emerald-400 font-semibold">{rightPercent}%</span>
          </div>
        </div>

        {/* Center Grip icon */}
        <div className={`p-0.5 rounded transition-transform ${
          isDragging ? 'scale-110 text-indigo-500' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200'
        }`}>
          {isHorizontal ? (
            <GripVertical className="w-3.5 h-3.5" />
          ) : (
            <GripHorizontal className="w-3.5 h-3.5" />
          )}
        </div>
      </div>

      {/* Right / Bottom Pane */}
      <div 
        className="h-full overflow-hidden transition-none"
        style={{
          width: isHorizontal ? `${(1 - splitRatio) * 100}%` : '100%',
          height: isHorizontal ? '100%' : `${(1 - splitRatio) * 100}%`,
        }}
      >
        <AppPane
          id="pane-right"
          side="right"
          title="Right (New)"
          badgeLabel="Right (New)"
          badgeColor="emerald"
          url={rightUrl}
          onChangeUrl={onChangeRightUrl}
          onReload={onReloadRight}
          refreshKey={rightRefreshKey}
          zoom={rightZoom}
          onChangeZoom={onChangeRightZoom}
          isDarkTheme={isDarkTheme}
          devicePreset={devicePreset}
          onToggleSolo={onSoloRight}
        />
      </div>
    </div>
  );
};
