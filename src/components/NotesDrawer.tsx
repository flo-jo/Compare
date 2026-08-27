import React, { useState } from 'react';
import { 
  X, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Circle, 
  Copy, 
  Check, 
  Sparkles, 
  History,
  FileText,
  Tag
} from 'lucide-react';
import { ReviewNote } from '../types';

interface NotesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notes: ReviewNote[];
  onAddNote: (note: Omit<ReviewNote, 'id' | 'timestamp'>) => void;
  onToggleStatus: (id: string) => void;
  onDeleteNote: (id: string) => void;
  isDarkTheme: boolean;
  leftUrl: string;
  rightUrl: string;
}

const DEFAULT_CHECKLIST = [
  'Header navigation and branding visual alignment',
  'Typography scale, font weights and line heights',
  'Spacing, padding and container margins consistency',
  'Mobile and responsive breakpoint adaptability',
  'Interactive states (hover, focus, active, loading)',
  'Color contrast and visual accessibility compliance',
];

export const NotesDrawer: React.FC<NotesDrawerProps> = ({
  isOpen,
  onClose,
  notes,
  onAddNote,
  onToggleStatus,
  onDeleteNote,
  isDarkTheme,
  leftUrl,
  rightUrl,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState<'Design' | 'UX' | 'Bug' | 'Performance' | 'General'>('Design');
  const [newSide, setNewSide] = useState<'left' | 'right' | 'both'>('right');
  const [copiedSummary, setCopiedSummary] = useState(false);

  if (!isOpen) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddNote({
      title: newTitle.trim(),
      description: newDesc.trim(),
      category: newCategory,
      side: newSide,
      status: 'note',
    });
    setNewTitle('');
    setNewDesc('');
    setIsAdding(false);
  };

  const handleExportSummary = () => {
    const lines = [
      `# UI Version Comparison Review`,
      `**Left (Old):** ${leftUrl}`,
      `**Right (New):** ${rightUrl}`,
      `**Date:** ${new Date().toLocaleDateString()}`,
      ``,
      `## Review Checklist & Notes (${notes.length} items)`,
      ...notes.map(n => `- [${n.status === 'resolved' ? 'x' : ' '}] **[${n.category}] (${n.side.toUpperCase()})** ${n.title}${n.description ? `\n  > ${n.description}` : ''}`),
    ];
    navigator.clipboard.writeText(lines.join('\n'));
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <div className={`w-80 sm:w-96 border-l flex flex-col h-full shrink-0 z-30 transition-colors shadow-xl ${
      isDarkTheme ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
    }`}>
      {/* Drawer Header */}
      <div className={`px-4 py-3 border-b flex items-center justify-between ${
        isDarkTheme ? 'border-slate-800 bg-slate-900/90' : 'border-slate-200 bg-slate-50'
      }`}>
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-indigo-500" />
          <h2 className="font-semibold text-sm">Diff Inspection Notes</h2>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleExportSummary}
            className="p-1.5 rounded-md text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Copy Review Summary Markdown"
          >
            {copiedSummary ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Drawer Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Quick Add Button or Form */}
        {!isAdding ? (
          <button
            onClick={() => setIsAdding(true)}
            className={`w-full py-2 px-3 rounded-lg border border-dashed text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
              isDarkTheme 
                ? 'border-slate-700 text-slate-300 hover:border-indigo-500 hover:text-indigo-400' 
                : 'border-slate-300 text-slate-600 hover:border-indigo-500 hover:text-indigo-600'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            Add Inspection Note
          </button>
        ) : (
          <form onSubmit={handleCreate} className={`p-3 rounded-lg border text-xs space-y-2.5 ${
            isDarkTheme ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50 border-slate-200'
          }`}>
            <input
              type="text"
              placeholder="Note title (e.g. Navigation bar contrast)"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className={`w-full px-2.5 py-1.5 rounded border text-xs outline-none ${
                isDarkTheme ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
              }`}
              autoFocus
            />
            <textarea
              placeholder="Detailed description or visual findings..."
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              rows={2}
              className={`w-full px-2.5 py-1.5 rounded border text-xs outline-none ${
                isDarkTheme ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
              }`}
            />
            <div className="flex items-center gap-2">
              <select
                aria-label="Category"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as any)}
                className={`text-xs px-2 py-1 rounded border ${
                  isDarkTheme ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
                }`}
              >
                <option value="Design">Design</option>
                <option value="UX">UX</option>
                <option value="Bug">Bug</option>
                <option value="Performance">Performance</option>
                <option value="General">General</option>
              </select>

              <select
                aria-label="Target side"
                value={newSide}
                onChange={(e) => setNewSide(e.target.value as any)}
                className={`text-xs px-2 py-1 rounded border ${
                  isDarkTheme ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300'
                }`}
              >
                <option value="right">Right (New)</option>
                <option value="left">Left (Old)</option>
                <option value="both">Both</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-2.5 py-1 rounded text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1 rounded bg-indigo-600 text-white text-xs font-medium hover:bg-indigo-700 transition-colors"
              >
                Save Note
              </button>
            </div>
          </form>
        )}

        {/* Notes List */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium px-1">
            <span>Observed Differences & Findings</span>
            <span>{notes.length} items</span>
          </div>

          {notes.length === 0 ? (
            <div className="p-4 text-center text-xs text-slate-400 border border-dashed rounded-lg border-slate-300 dark:border-slate-800">
              No notes logged yet. Click above or check off items as you evaluate both apps.
            </div>
          ) : (
            notes.map((note) => (
              <div
                key={note.id}
                className={`p-3 rounded-lg border transition-all text-xs space-y-1.5 ${
                  note.status === 'resolved'
                    ? (isDarkTheme ? 'bg-slate-900/40 border-slate-800 opacity-60' : 'bg-slate-50 border-slate-200 opacity-70')
                    : (isDarkTheme ? 'bg-slate-800/60 border-slate-700/80' : 'bg-white border-slate-200 shadow-xs')
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <button
                    onClick={() => onToggleStatus(note.id)}
                    className="flex items-center gap-1.5 font-medium text-left flex-1 group"
                  >
                    {note.status === 'resolved' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    ) : (
                      <Circle className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-500 shrink-0" />
                    )}
                    <span className={note.status === 'resolved' ? 'line-through text-slate-400' : ''}>
                      {note.title}
                    </span>
                  </button>

                  <button
                    onClick={() => onDeleteNote(note.id)}
                    className="text-slate-400 hover:text-rose-500 transition-colors p-0.5"
                    title="Delete note"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>

                {note.description && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 pl-5">
                    {note.description}
                  </p>
                )}

                <div className="flex items-center gap-1.5 pl-5 pt-0.5">
                  <span className="px-1.5 py-0.2 rounded text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {note.category}
                  </span>
                  <span className={`px-1.5 py-0.2 rounded text-[10px] font-semibold ${
                    note.side === 'right' 
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
                      : note.side === 'left' 
                      ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                      : 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                  }`}>
                    {note.side === 'right' ? 'New (V2)' : note.side === 'left' ? 'Old (V1)' : 'Both'}
                  </span>
                  <span className="text-[10px] text-slate-400 ml-auto font-mono">
                    {note.timestamp}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Verification Checklist */}
        <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
          <span className="text-[11px] font-medium text-slate-400 px-1 block">
            Suggested Verification Checklist
          </span>
          <div className="space-y-1 text-xs">
            {DEFAULT_CHECKLIST.map((item, i) => (
              <button
                key={i}
                onClick={() => {
                  onAddNote({
                    title: item,
                    description: 'Inspected and verified during side-by-side review',
                    category: 'Design',
                    side: 'both',
                    status: 'note',
                  });
                }}
                className={`w-full text-left px-2 py-1.5 rounded text-[11px] flex items-center gap-2 transition-colors ${
                  isDarkTheme 
                    ? 'hover:bg-slate-800 text-slate-300' 
                    : 'hover:bg-slate-100 text-slate-600'
                }`}
              >
                <Plus className="w-3 h-3 text-indigo-500 shrink-0" />
                <span className="truncate">{item}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
