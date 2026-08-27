/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ViewMode, DevicePresetId, ReviewNote } from './types';
import { HeaderBar } from './components/HeaderBar';
import { SplitView } from './components/SplitView';
import { DiffCurtainView } from './components/DiffCurtainView';
import { OnionSkinView } from './components/OnionSkinView';
import { AppPane } from './components/AppPane';
import { NotesDrawer } from './components/NotesDrawer';
import { UrlSettingsModal } from './components/UrlSettingsModal';

const DEFAULT_LEFT_URL = 'https://test-phi-five-imhy8mhato.vercel.app/';
const DEFAULT_RIGHT_URL = 'https://improved-ui.vercel.app/';

const INITIAL_NOTES: ReviewNote[] = [
  {
    id: 'note-1',
    category: 'Design',
    title: 'Visual hierarchy & contrast',
    description: 'Compare typography sizes, button states, and spacing refinements between old and new.',
    side: 'both',
    status: 'note',
    timestamp: 'Initial',
  },
  {
    id: 'note-2',
    category: 'UX',
    title: 'Responsive & layout adaptability',
    description: 'Verify behavior across desktop, tablet, and mobile viewports.',
    side: 'right',
    status: 'note',
    timestamp: 'Initial',
  }
];

export default function App() {
  const [leftUrl, setLeftUrl] = useState<string>(() => {
    return localStorage.getItem('comparator_left_url') || DEFAULT_LEFT_URL;
  });
  const [rightUrl, setRightUrl] = useState<string>(() => {
    return localStorage.getItem('comparator_right_url') || DEFAULT_RIGHT_URL;
  });

  const [viewMode, setViewMode] = useState<ViewMode>('split-horizontal');
  const [devicePreset, setDevicePreset] = useState<DevicePresetId>('responsive');
  const [splitRatio, setSplitRatio] = useState<number>(0.5);

  const [leftRefreshKey, setLeftRefreshKey] = useState(0);
  const [rightRefreshKey, setRightRefreshKey] = useState(0);

  const [leftZoom, setLeftZoom] = useState(100);
  const [rightZoom, setRightZoom] = useState(100);

  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(() => {
    const saved = localStorage.getItem('comparator_theme');
    if (saved !== null) return saved === 'dark';
    return true; // Default to professional dark/black theme
  });

  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [notes, setNotes] = useState<ReviewNote[]>(() => {
    const saved = localStorage.getItem('comparator_notes');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return INITIAL_NOTES;
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('comparator_theme', isDarkTheme ? 'dark' : 'light');
  }, [isDarkTheme]);

  useEffect(() => {
    localStorage.setItem('comparator_left_url', leftUrl);
  }, [leftUrl]);

  useEffect(() => {
    localStorage.setItem('comparator_right_url', rightUrl);
  }, [rightUrl]);

  useEffect(() => {
    localStorage.setItem('comparator_notes', JSON.stringify(notes));
  }, [notes]);

  const handleRefreshBoth = () => {
    setLeftRefreshKey((k) => k + 1);
    setRightRefreshKey((k) => k + 1);
  };

  const handleSwapSides = () => {
    const tempL = leftUrl;
    const tempR = rightUrl;
    setLeftUrl(tempR);
    setRightUrl(tempL);
    handleRefreshBoth();
  };

  const handleResetSplit = () => {
    setSplitRatio(0.5);
  };

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const handleAddNote = (newNote: Omit<ReviewNote, 'id' | 'timestamp'>) => {
    const note: ReviewNote = {
      ...newNote,
      id: 'note_' + Date.now(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setNotes((prev) => [note, ...prev]);
  };

  const handleToggleStatus = (id: string) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, status: n.status === 'resolved' ? 'note' : 'resolved' } : n
      )
    );
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const handleResetDefaults = () => {
    setLeftUrl(DEFAULT_LEFT_URL);
    setRightUrl(DEFAULT_RIGHT_URL);
    handleRefreshBoth();
  };

  return (
    <div className={`flex flex-col h-screen w-screen overflow-hidden font-sans ${isDarkTheme ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-800'}`}>
      {/* Top Main Navigation & Controls Toolbar */}
      <HeaderBar
        viewMode={viewMode}
        setViewMode={setViewMode}
        devicePreset={devicePreset}
        setDevicePreset={setDevicePreset}
        onRefreshBoth={handleRefreshBoth}
        onSwapSides={handleSwapSides}
        onResetSplit={handleResetSplit}
        isNotesOpen={isNotesOpen}
        setIsNotesOpen={setIsNotesOpen}
        isDarkTheme={isDarkTheme}
        setIsDarkTheme={setIsDarkTheme}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        onOpenSettings={() => setIsSettingsOpen(true)}
        noteCount={notes.length}
      />

      {/* Main Workspace Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Active Comparison Canvas */}
        <main className="flex-1 h-full w-full overflow-hidden relative">
          {viewMode === 'split-horizontal' && (
            <SplitView
              orientation="horizontal"
              leftUrl={leftUrl}
              rightUrl={rightUrl}
              onChangeLeftUrl={setLeftUrl}
              onChangeRightUrl={setRightUrl}
              leftRefreshKey={leftRefreshKey}
              rightRefreshKey={rightRefreshKey}
              onReloadLeft={() => setLeftRefreshKey((k) => k + 1)}
              onReloadRight={() => setRightRefreshKey((k) => k + 1)}
              leftZoom={leftZoom}
              rightZoom={rightZoom}
              onChangeLeftZoom={setLeftZoom}
              onChangeRightZoom={setRightZoom}
              splitRatio={splitRatio}
              setSplitRatio={setSplitRatio}
              isDarkTheme={isDarkTheme}
              devicePreset={devicePreset}
              onSoloLeft={() => setViewMode('left-solo')}
              onSoloRight={() => setViewMode('right-solo')}
            />
          )}

          {viewMode === 'split-vertical' && (
            <SplitView
              orientation="vertical"
              leftUrl={leftUrl}
              rightUrl={rightUrl}
              onChangeLeftUrl={setLeftUrl}
              onChangeRightUrl={setRightUrl}
              leftRefreshKey={leftRefreshKey}
              rightRefreshKey={rightRefreshKey}
              onReloadLeft={() => setLeftRefreshKey((k) => k + 1)}
              onReloadRight={() => setRightRefreshKey((k) => k + 1)}
              leftZoom={leftZoom}
              rightZoom={rightZoom}
              onChangeLeftZoom={setLeftZoom}
              onChangeRightZoom={setRightZoom}
              splitRatio={splitRatio}
              setSplitRatio={setSplitRatio}
              isDarkTheme={isDarkTheme}
              devicePreset={devicePreset}
              onSoloLeft={() => setViewMode('left-solo')}
              onSoloRight={() => setViewMode('right-solo')}
            />
          )}

          {viewMode === 'curtain' && (
            <DiffCurtainView
              leftUrl={leftUrl}
              rightUrl={rightUrl}
              leftRefreshKey={leftRefreshKey}
              rightRefreshKey={rightRefreshKey}
              onReloadBoth={handleRefreshBoth}
              isDarkTheme={isDarkTheme}
              devicePreset={devicePreset}
            />
          )}

          {viewMode === 'onion' && (
            <OnionSkinView
              leftUrl={leftUrl}
              rightUrl={rightUrl}
              leftRefreshKey={leftRefreshKey}
              rightRefreshKey={rightRefreshKey}
              isDarkTheme={isDarkTheme}
              devicePreset={devicePreset}
            />
          )}

          {viewMode === 'left-solo' && (
            <AppPane
              id="pane-left-solo"
              side="left"
              title="Left (Old Version)"
              badgeLabel="Left (Old)"
              badgeColor="amber"
              url={leftUrl}
              onChangeUrl={setLeftUrl}
              onReload={() => setLeftRefreshKey((k) => k + 1)}
              refreshKey={leftRefreshKey}
              zoom={leftZoom}
              onChangeZoom={setLeftZoom}
              isDarkTheme={isDarkTheme}
              devicePreset={devicePreset}
              isSolo={true}
              onToggleSolo={() => setViewMode('split-horizontal')}
            />
          )}

          {viewMode === 'right-solo' && (
            <AppPane
              id="pane-right-solo"
              side="right"
              title="Right (New Version)"
              badgeLabel="Right (New)"
              badgeColor="emerald"
              url={rightUrl}
              onChangeUrl={setRightUrl}
              onReload={() => setRightRefreshKey((k) => k + 1)}
              refreshKey={rightRefreshKey}
              zoom={rightZoom}
              onChangeZoom={setRightZoom}
              isDarkTheme={isDarkTheme}
              devicePreset={devicePreset}
              isSolo={true}
              onToggleSolo={() => setViewMode('split-horizontal')}
            />
          )}
        </main>

        {/* Inspection Notes Drawer */}
        <NotesDrawer
          isOpen={isNotesOpen}
          onClose={() => setIsNotesOpen(false)}
          notes={notes}
          onAddNote={handleAddNote}
          onToggleStatus={handleToggleStatus}
          onDeleteNote={handleDeleteNote}
          isDarkTheme={isDarkTheme}
          leftUrl={leftUrl}
          rightUrl={rightUrl}
        />
      </div>

      {/* URL & Subroute Configuration Modal */}
      <UrlSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        leftUrl={leftUrl}
        rightUrl={rightUrl}
        onSaveUrls={(l, r) => {
          setLeftUrl(l);
          setRightUrl(r);
          handleRefreshBoth();
        }}
        onResetDefaults={handleResetDefaults}
        isDarkTheme={isDarkTheme}
      />
    </div>
  );
}
