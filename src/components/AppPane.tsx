import React, { useState, useRef } from 'react';
import { 
  RotateCw, 
  ExternalLink, 
  Copy, 
  Check, 
  ZoomIn, 
  ZoomOut, 
  Maximize2,
  Minimize2,
  Sparkles,
  History,
  ShieldCheck,
  Smartphone,
  Tablet,
  Laptop,
  Monitor
} from 'lucide-react';
import { DevicePresetId } from '../types';
import { DEVICE_PRESETS } from './HeaderBar';

interface AppPaneProps {
  id: string;
  side: 'left' | 'right';
  title: string;
  badgeLabel: string;
  badgeColor: 'amber' | 'emerald' | 'indigo' | 'slate';
  url: string;
  onChangeUrl: (newUrl: string) => void;
  onReload: () => void;
  refreshKey: number;
  zoom: number;
  onChangeZoom: (zoom: number) => void;
  isDarkTheme: boolean;
  devicePreset: DevicePresetId;
  isSolo?: boolean;
  onToggleSolo?: () => void;
}

export const AppPane: React.FC<AppPaneProps> = ({
  id,
  side,
  title,
  badgeLabel,
  badgeColor,
  url,
  onChangeUrl,
  onReload,
  refreshKey,
  zoom,
  onChangeZoom,
  isDarkTheme,
  devicePreset,
  isSolo,
  onToggleSolo,
}) => {
  const [copied, setCopied] = useState(false);
  const [isEditingUrl, setIsEditingUrl] = useState(false);
  const [inputUrl, setInputUrl] = useState(url);
  const [isLoading, setIsLoading] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Sync input URL if prop updates
  React.useEffect(() => {
    setInputUrl(url);
  }, [url]);

  // When refreshKey changes, trigger loading state
  React.useEffect(() => {
    setIsLoading(true);
  }, [refreshKey, url]);

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmitUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputUrl.trim()) {
      let finalUrl = inputUrl.trim();
      if (!/^https?:\/\//i.test(finalUrl)) {
        finalUrl = 'https://' + finalUrl;
      }
      onChangeUrl(finalUrl);
      setIsEditingUrl(false);
    }
  };

  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  const activePreset = DEVICE_PRESETS.find(p => p.id === devicePreset) || DEVICE_PRESETS[0];
  const isConstrained = activePreset.width !== null;

  const badgeClasses = {
    amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    indigo: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
    slate: 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20',
  }[badgeColor];

  return (
    <div 
      id={id} 
      className={`flex flex-col h-full w-full overflow-hidden transition-colors ${
        isDarkTheme ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'
      }`}
    >
      {/* Pane Navigation & Control Header */}
      <div className={`px-3 py-2 border-b flex items-center justify-between gap-2 shrink-0 select-none ${
        isDarkTheme ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
      }`}>
        {/* Left: Badge & Title */}
        <div className="flex items-center gap-2 min-w-0">
          <span className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border flex items-center gap-1 shrink-0 ${badgeClasses}`}>
            {side === 'left' ? <History className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
            {badgeLabel}
          </span>
          <span className="text-xs font-semibold truncate hidden sm:inline" title={title}>
            {title}
          </span>
        </div>

        {/* Center: URL display or edit box */}
        <div className="flex-1 max-w-md mx-1">
          {isEditingUrl ? (
            <form onSubmit={handleSubmitUrl} className="flex items-center">
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                onBlur={() => {
                  handleSubmitUrl({ preventDefault: () => {} } as any);
                }}
                autoFocus
                className={`w-full text-xs px-2.5 py-1 rounded-md border outline-none font-mono ${
                  isDarkTheme 
                    ? 'bg-slate-800 border-indigo-500 text-white' 
                    : 'bg-white border-indigo-500 text-slate-800'
                }`}
                placeholder="https://..."
              />
            </form>
          ) : (
            <button
              onClick={() => setIsEditingUrl(true)}
              className={`w-full flex items-center justify-between px-2.5 py-1 rounded-md border text-xs font-mono truncate transition-all text-left group ${
                isDarkTheme
                  ? 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:border-slate-600'
                  : 'bg-slate-100/80 border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
              title="Click to edit URL"
            >
              <span className="truncate">{url}</span>
              <span className="text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 shrink-0 ml-1">Edit</span>
            </button>
          )}
        </div>

        {/* Right: Actions (Copy, Reload, Zoom, Open External, Solo) */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            id={`btn-copy-${side}`}
            onClick={handleCopy}
            className="p-1 rounded-md text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
            title="Copy URL"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          <button
            id={`btn-reload-${side}`}
            onClick={onReload}
            className={`p-1 rounded-md text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors ${
              isLoading ? 'animate-spin text-indigo-500' : ''
            }`}
            title="Reload Pane"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>

          {/* Zoom controls */}
          <div className="hidden xl:flex items-center gap-0.5 pl-1 border-l border-slate-200 dark:border-slate-700">
            <button
              onClick={() => onChangeZoom(Math.max(50, zoom - 10))}
              disabled={zoom <= 50}
              className="p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 disabled:opacity-40"
              title="Zoom Out"
            >
              <ZoomOut className="w-3 h-3" />
            </button>
            <span className="text-[10px] font-mono text-slate-400 w-8 text-center">{zoom}%</span>
            <button
              onClick={() => onChangeZoom(Math.min(150, zoom + 10))}
              disabled={zoom >= 150}
              className="p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 disabled:opacity-40"
              title="Zoom In"
            >
              <ZoomIn className="w-3 h-3" />
            </button>
          </div>

          <a
            id={`link-ext-${side}`}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1 rounded-md text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
            title="Open in new window"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          {onToggleSolo && (
            <button
              id={`btn-solo-${side}`}
              onClick={onToggleSolo}
              className={`p-1 rounded-md transition-colors ${
                isSolo 
                  ? 'bg-indigo-500/10 text-indigo-500 font-medium' 
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
              title={isSolo ? "Restore split view" : "Solo maximize this app"}
            >
              {isSolo ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>

      {/* Pane Body / Device Mockup Wrapper */}
      <div className={`flex-1 relative overflow-auto flex items-center justify-center p-0 ${
        isConstrained ? (isDarkTheme ? 'bg-slate-900/50 p-4' : 'bg-slate-200/50 p-4') : ''
      }`}>
        {/* Loading overlay indicator */}
        {isLoading && (
          <div className="absolute inset-0 bg-slate-900/10 dark:bg-slate-950/20 backdrop-blur-[1px] flex items-center justify-center z-10 pointer-events-none transition-opacity">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-slate-800 shadow-md border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300">
              <RotateCw className="w-3.5 h-3.5 animate-spin text-indigo-500" />
              <span>Loading {title}...</span>
            </div>
          </div>
        )}

        {/* Frame container */}
        <div 
          className={`h-full w-full relative transition-all ${
            isConstrained 
              ? 'rounded-xl shadow-2xl border-4 border-slate-800 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shrink-0' 
              : ''
          }`}
          style={{
            maxWidth: activePreset.width ? `${activePreset.width}px` : '100%',
            maxHeight: activePreset.height ? `${activePreset.height}px` : '100%',
          }}
        >
          {/* Mockup top status bar when frame is active */}
          {isConstrained && (
            <div className="h-6 bg-slate-800 dark:bg-slate-700 px-3 flex items-center justify-between text-[10px] text-slate-300 select-none">
              <span className="font-semibold">{activePreset.name}</span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                <span className="font-mono text-[9px]">{activePreset.width} × {activePreset.height}</span>
              </div>
            </div>
          )}

          {/* Iframe element */}
          <iframe
            key={`${url}-${refreshKey}`}
            ref={iframeRef}
            src={url}
            title={title}
            onLoad={handleIframeLoad}
            className={`w-full h-full border-0 ${isDarkTheme ? 'bg-slate-950' : 'bg-white'}`}
            style={{
              transform: zoom !== 100 ? `scale(${zoom / 100})` : undefined,
              transformOrigin: 'top left',
              width: zoom !== 100 ? `${10000 / zoom}%` : '100%',
              height: zoom !== 100 ? `${10000 / zoom}%` : '100%',
            }}
            sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-modals allow-downloads"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};
