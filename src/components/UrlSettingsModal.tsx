import React, { useState } from 'react';
import { X, Settings, RotateCcw, Link2, ExternalLink, Sparkles, History } from 'lucide-react';

interface UrlSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  leftUrl: string;
  rightUrl: string;
  onSaveUrls: (left: string, right: string) => void;
  onResetDefaults: () => void;
  isDarkTheme: boolean;
}

export const UrlSettingsModal: React.FC<UrlSettingsModalProps> = ({
  isOpen,
  onClose,
  leftUrl,
  rightUrl,
  onSaveUrls,
  onResetDefaults,
  isDarkTheme,
}) => {
  const [tempLeft, setTempLeft] = useState(leftUrl);
  const [tempRight, setTempRight] = useState(rightUrl);
  const [syncSubpath, setSyncSubpath] = useState('');

  React.useEffect(() => {
    setTempLeft(leftUrl);
    setTempRight(rightUrl);
  }, [leftUrl, rightUrl, isOpen]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveUrls(tempLeft.trim(), tempRight.trim());
    onClose();
  };

  const handleApplySubpath = () => {
    if (!syncSubpath) return;
    const cleanSubpath = syncSubpath.startsWith('/') ? syncSubpath : `/${syncSubpath}`;
    
    // Parse origin for left and right
    try {
      const leftObj = new URL(tempLeft);
      leftObj.pathname = cleanSubpath;
      setTempLeft(leftObj.toString());
    } catch {
      // fallback
    }

    try {
      const rightObj = new URL(tempRight);
      rightObj.pathname = cleanSubpath;
      setTempRight(rightObj.toString());
    } catch {
      // fallback
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs select-none">
      <div className={`w-full max-w-lg rounded-2xl border shadow-2xl overflow-hidden transition-colors ${
        isDarkTheme ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
      }`}>
        {/* Header */}
        <div className={`px-5 py-4 border-b flex items-center justify-between ${
          isDarkTheme ? 'border-slate-800 bg-slate-900/90' : 'border-slate-200 bg-slate-50'
        }`}>
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-indigo-500" />
            <h3 className="font-semibold text-base">Comparator Configuration</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSave} className="p-5 space-y-4 text-sm">
          {/* Left Old App URL */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold flex items-center gap-1.5 text-amber-500">
              <History className="w-3.5 h-3.5" />
              Left (Old Version) Endpoint
            </label>
            <input
              type="text"
              value={tempLeft}
              onChange={(e) => setTempLeft(e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border text-xs font-mono outline-none focus:ring-2 focus:ring-indigo-500 ${
                isDarkTheme ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
              }`}
              placeholder="https://test-phi-five-imhy8mhato.vercel.app/"
            />
          </div>

          {/* Right New App URL */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold flex items-center gap-1.5 text-emerald-500">
              <Sparkles className="w-3.5 h-3.5" />
              Right (New Version) Endpoint
            </label>
            <input
              type="text"
              value={tempRight}
              onChange={(e) => setTempRight(e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border text-xs font-mono outline-none focus:ring-2 focus:ring-indigo-500 ${
                isDarkTheme ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
              }`}
              placeholder="https://improved-ui.vercel.app/"
            />
          </div>

          {/* Synchronized Subroute Quick Append */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
            <label className="text-xs font-medium text-slate-500 flex items-center gap-1">
              <Link2 className="w-3.5 h-3.5 text-indigo-400" />
              Synchronized Sub-route / Path (e.g. /dashboard, /pricing)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={syncSubpath}
                onChange={(e) => setSyncSubpath(e.target.value)}
                placeholder="/settings"
                className={`flex-1 px-3 py-1.5 rounded-lg border text-xs font-mono outline-none ${
                  isDarkTheme ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-300'
                }`}
              />
              <button
                type="button"
                onClick={handleApplySubpath}
                className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 transition-colors text-xs font-medium"
              >
                Apply to Both
              </button>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                onResetDefaults();
                setTempLeft('https://test-phi-five-imhy8mhato.vercel.app/');
                setTempRight('https://improved-ui.vercel.app/');
              }}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-500 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Original URLs
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-sm"
              >
                Apply Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
