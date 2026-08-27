import React from 'react';
import { 
  Columns, 
  Rows, 
  Split, 
  Layers, 
  RotateCw, 
  Laptop, 
  Smartphone, 
  Tablet, 
  Monitor, 
  ArrowLeftRight, 
  FileText, 
  Moon, 
  Sun,
  Maximize2,
  Minimize2,
  Settings,
  Sparkles
} from 'lucide-react';
import { ViewMode, DevicePresetId, DevicePreset } from '../types';

interface HeaderBarProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  devicePreset: DevicePresetId;
  setDevicePreset: (preset: DevicePresetId) => void;
  onRefreshBoth: () => void;
  onSwapSides: () => void;
  onResetSplit: () => void;
  isNotesOpen: boolean;
  setIsNotesOpen: (open: boolean) => void;
  isDarkTheme: boolean;
  setIsDarkTheme: (dark: boolean) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onOpenSettings: () => void;
  noteCount: number;
}

export const DEVICE_PRESETS: DevicePreset[] = [
  { id: 'responsive', name: 'Fluid Fit', width: null, height: null, iconName: 'Monitor' },
  { id: 'desktop', name: 'Desktop (1440px)', width: 1440, height: 900, iconName: 'Monitor' },
  { id: 'laptop', name: 'Laptop (1280px)', width: 1280, height: 800, iconName: 'Laptop' },
  { id: 'tablet', name: 'Tablet (768px)', width: 768, height: 1024, iconName: 'Tablet' },
  { id: 'mobile', name: 'Mobile (390px)', width: 390, height: 844, iconName: 'Smartphone' },
];

export const HeaderBar: React.FC<HeaderBarProps> = ({
  viewMode,
  setViewMode,
  devicePreset,
  setDevicePreset,
  onRefreshBoth,
  onSwapSides,
  onResetSplit,
  isNotesOpen,
  setIsNotesOpen,
  isDarkTheme,
  setIsDarkTheme,
  isFullscreen,
  onToggleFullscreen,
  onOpenSettings,
  noteCount,
}) => {
  return (
    <header className={`h-14 border-b px-4 flex items-center justify-between shrink-0 select-none transition-colors ${
      isDarkTheme 
        ? 'bg-slate-900 border-slate-800 text-slate-100' 
        : 'bg-white border-slate-200 text-slate-800 shadow-xs'
    }`}>
      {/* Brand & Comparison Meta */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-linear-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white shadow-sm font-bold text-xs tracking-wider">
            VS
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-sm tracking-tight">App Comparator</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full font-medium bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                Diff Suite
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-normal">Side-by-side inspection workbench</p>
          </div>
        </div>

        <div className="h-5 w-px bg-slate-300/50 dark:bg-slate-700/60 mx-1 hidden sm:block" />

        {/* View Mode Segmented Controls */}
        <div className="hidden lg:flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 text-xs">
          <button
            id="view-mode-split-h"
            onClick={() => setViewMode('split-horizontal')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-all ${
              viewMode === 'split-horizontal'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            title="Side by Side (Horizontal Split)"
          >
            <Columns className="w-3.5 h-3.5" />
            <span>Side by Side</span>
          </button>
          
          <button
            id="view-mode-split-v"
            onClick={() => setViewMode('split-vertical')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-all ${
              viewMode === 'split-vertical'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            title="Stacked (Vertical Split)"
          >
            <Rows className="w-3.5 h-3.5" />
            <span>Stacked</span>
          </button>

          <button
            id="view-mode-curtain"
            onClick={() => setViewMode('curtain')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-all ${
              viewMode === 'curtain'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            title="Interactive Diff Curtain Slider"
          >
            <Split className="w-3.5 h-3.5" />
            <span>Diff Curtain</span>
          </button>

          <button
            id="view-mode-onion"
            onClick={() => setViewMode('onion')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-all ${
              viewMode === 'onion'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            title="Onion Skin Opacity Blend"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Onion Skin</span>
          </button>
        </div>
      </div>

      {/* Middle: Device Viewport Selector */}
      <div className="flex items-center gap-1">
        <div className="flex items-center p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 text-xs">
          <button
            id="device-fluid"
            onClick={() => setDevicePreset('responsive')}
            className={`p-1.5 rounded-md transition-colors ${
              devicePreset === 'responsive'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
            title="Fluid 100% Fit"
          >
            <Monitor className="w-3.5 h-3.5" />
          </button>
          <button
            id="device-laptop"
            onClick={() => setDevicePreset('laptop')}
            className={`p-1.5 rounded-md transition-colors ${
              devicePreset === 'laptop'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
            title="Laptop (1280px)"
          >
            <Laptop className="w-3.5 h-3.5" />
          </button>
          <button
            id="device-tablet"
            onClick={() => setDevicePreset('tablet')}
            className={`p-1.5 rounded-md transition-colors ${
              devicePreset === 'tablet'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
            title="Tablet (768px)"
          >
            <Tablet className="w-3.5 h-3.5" />
          </button>
          <button
            id="device-mobile"
            onClick={() => setDevicePreset('mobile')}
            className={`p-1.5 rounded-md transition-colors ${
              devicePreset === 'mobile'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
            title="Mobile (390px)"
          >
            <Smartphone className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Small Screen View Mode Dropdown fallback */}
        <div className="lg:hidden">
          <select
            aria-label="Select comparison view mode"
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as ViewMode)}
            className="text-xs font-medium px-2 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
          >
            <option value="split-horizontal">Side by Side</option>
            <option value="split-vertical">Stacked</option>
            <option value="curtain">Diff Curtain</option>
            <option value="onion">Onion Skin</option>
            <option value="left-solo">Old Only</option>
            <option value="right-solo">New Only</option>
          </select>
        </div>
      </div>

      {/* Right Controls: Actions & Tools */}
      <div className="flex items-center gap-1.5">
        <button
          id="btn-swap-sides"
          onClick={onSwapSides}
          className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="Swap Left and Right"
        >
          <ArrowLeftRight className="w-4 h-4" />
        </button>

        <button
          id="btn-refresh-both"
          onClick={onRefreshBoth}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          title="Reload Both Applications"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Reload Both</span>
        </button>

        <button
          id="btn-notes-drawer"
          onClick={() => setIsNotesOpen(!isNotesOpen)}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors relative ${
            isNotesOpen
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
          title="Comparison Review Notes"
        >
          <FileText className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Notes</span>
          {noteCount > 0 && (
            <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
              isNotesOpen ? 'bg-white text-indigo-700' : 'bg-indigo-500 text-white'
            }`}>
              {noteCount}
            </span>
          )}
        </button>

        <button
          id="btn-settings"
          onClick={onOpenSettings}
          className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title="Configure URLs & Sync Routes"
        >
          <Settings className="w-4 h-4" />
        </button>

        <button
          id="btn-theme-toggle"
          onClick={() => setIsDarkTheme(!isDarkTheme)}
          className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title={isDarkTheme ? "Switch to Light theme" : "Switch to Dark theme"}
        >
          {isDarkTheme ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <button
          id="btn-fullscreen-toggle"
          onClick={onToggleFullscreen}
          className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors hidden md:block"
          title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Workbench"}
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
};
