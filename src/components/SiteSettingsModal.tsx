import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { EditorMode, SiteProject } from '../types';

interface SiteSettingsModalProps {
  project: SiteProject;
  onSave: (updates: Partial<SiteProject>) => void;
  onClose: () => void;
}

export const SiteSettingsModal: React.FC<SiteSettingsModalProps> = ({
  project,
  onSave,
  onClose,
}) => {
  const [name, setName] = useState(project.name);
  const [title, setTitle] = useState(project.title);
  const [description, setDescription] = useState(project.description);
  const [mode, setMode] = useState<EditorMode>(project.mode);
  const [enableTailwindCdn, setEnableTailwindCdn] = useState(project.enableTailwindCdn);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: name.trim() || 'Untitled Website',
      title: title.trim() || name.trim() || 'Untitled Website',
      description: description.trim(),
      mode,
      enableTailwindCdn,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="site-settings-title"
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
          <h2
            id="site-settings-title"
            className="text-lg font-semibold text-slate-900 dark:text-slate-100"
          >
            Site Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close site settings"
            className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="site-name"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Project Name
            </label>
            <input
              id="site-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div>
            <label
              htmlFor="site-title"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Document &lt;title&gt;
            </label>
            <input
              id="site-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div>
            <label
              htmlFor="site-description"
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Meta Description
            </label>
            <textarea
              id="site-description"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Code Structure Mode
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMode('single')}
                className={`rounded-md border px-3 py-2 text-left text-xs transition-colors ${
                  mode === 'single'
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-100'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <div className="font-semibold">Single HTML File</div>
                <div className="mt-0.5 text-[11px] opacity-80">
                  Best for pasting a complete HTML file
                </div>
              </button>
              <button
                type="button"
                onClick={() => setMode('split')}
                className={`rounded-md border px-3 py-2 text-left text-xs transition-colors ${
                  mode === 'split'
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-100'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <div className="font-semibold">Split HTML / CSS / JS</div>
                <div className="mt-0.5 text-[11px] opacity-80">
                  Separate tabs compiled into one site
                </div>
              </button>
            </div>
          </div>

          <label className="flex items-start gap-3 rounded-md border border-slate-200 p-3 dark:border-slate-800">
            <input
              type="checkbox"
              checked={enableTailwindCdn}
              onChange={(e) => setEnableTailwindCdn(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
            />
            <span className="text-xs text-slate-700 dark:text-slate-300">
              <strong className="block font-semibold text-slate-900 dark:text-slate-100">
                Include Tailwind CSS Runtime
              </strong>
              Enable this if your pasted HTML uses Tailwind utility classes without an embedded stylesheet.
            </span>
          </label>

          <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="whitespace-nowrap shrink-0 rounded-md border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="whitespace-nowrap shrink-0 rounded-md bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700"
            >
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
