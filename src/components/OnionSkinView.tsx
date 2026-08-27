import React, { useState } from 'react';
import { Layers, Sparkles, History, Sliders } from 'lucide-react';
import { DevicePresetId } from '../types';
import { DEVICE_PRESETS } from './HeaderBar';

interface OnionSkinViewProps {
  leftUrl: string;
  rightUrl: string;
  leftRefreshKey: number;
  rightRefreshKey: number;
  isDarkTheme: boolean;
  devicePreset: DevicePresetId;
}

export const OnionSkinView: React.FC<OnionSkinViewProps> = ({
  leftUrl,
  rightUrl,
  leftRefreshKey,
  rightRefreshKey,
  isDarkTheme,
  devicePreset,
}) => {
  const [opacity, setOpacity] = useState(50); // 0 to 100
  const [blendMode, setBlendMode] = useState<'normal' | 'difference' | 'overlay'>('normal');

  const activePreset = DEVICE_PRESETS.find(p => p.id === devicePreset) || DEVICE_PRESETS[0];
  const isConstrained = activePreset.width !== null;

  return (
    <div className={`flex flex-col h-full w-full select-none overflow-hidden ${
      isDarkTheme ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-800'
    }`}>
      {/* Onion Skin Toolbar */}
      <div className={`px-4 py-2 border-b flex flex-wrap items-center justify-between gap-3 text-xs shrink-0 ${
        isDarkTheme ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-500 font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>Onion Skin Blend</span>
          </div>
          <span className="text-slate-400 hidden sm:inline">
            Superimpose both app versions with variable opacity & blend modes to identify layout shifts
          </span>
        </div>

        {/* Controls: Opacity Slider & Blend Modes */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-400 font-medium">Blend:</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setBlendMode('normal')}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
                  blendMode === 'normal'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                Normal
              </button>
              <button
                onClick={() => setBlendMode('difference')}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
                  blendMode === 'difference'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
                title="Difference highlights pixels that changed"
              >
                Difference
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 min-w-[180px]">
            <span className="text-[11px] text-amber-500 font-semibold">Old (V1)</span>
            <input
              type="range"
              min="0"
              max="100"
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="w-24 accent-indigo-600 cursor-pointer h-1.5 bg-slate-300 dark:bg-slate-700 rounded-lg"
            />
            <span className="text-[11px] text-emerald-500 font-semibold">New (V2)</span>
            <span className="text-[10px] font-mono text-slate-400 w-8">{opacity}%</span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className={`flex-1 relative flex items-center justify-center overflow-hidden p-0 ${
        isConstrained ? (isDarkTheme ? 'bg-slate-900/50 p-4' : 'bg-slate-200/50 p-4') : ''
      }`}>
        <div 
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
          {/* Base Layer: Left (Old) */}
          <div className="absolute inset-0 w-full h-full">
            <iframe
              key={`left-${leftRefreshKey}`}
              src={leftUrl}
              title="Left (Old) Application"
              className={`w-full h-full border-0 ${isDarkTheme ? 'bg-slate-950' : 'bg-white'}`}
              sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-modals allow-downloads"
            />
          </div>

          {/* Top Layer: Right (New) with Opacity & Blend Mode */}
          <div 
            className="absolute inset-0 w-full h-full pointer-events-none transition-opacity"
            style={{
              opacity: opacity / 100,
              mixBlendMode: blendMode,
            }}
          >
            <iframe
              key={`right-${rightRefreshKey}`}
              src={rightUrl}
              title="Right (New) Application"
              className={`w-full h-full border-0 ${isDarkTheme ? 'bg-slate-950' : 'bg-white'}`}
              sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-modals allow-downloads"
            />
          </div>

          {/* Floating Badges */}
          <div className="absolute bottom-4 left-4 pointer-events-none flex items-center gap-2 z-10">
            <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-600/90 text-white shadow-md flex items-center gap-1 backdrop-blur-xs">
              <History className="w-3 h-3" />
              Old (Base)
            </span>
            <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-600/90 text-white shadow-md flex items-center gap-1 backdrop-blur-xs">
              <Sparkles className="w-3 h-3" />
              New ({opacity}%)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
