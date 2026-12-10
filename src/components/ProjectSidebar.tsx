import React, { useState } from 'react';
import { Check, Copy, Moon, Plus, Sun, Trash2 } from 'lucide-react';
import { SiteProject } from '../types';

interface ProjectSidebarProps {
  projects: SiteProject[];
  activeProjectId: string;
  onSelectProject: (id: string) => void;
  onCreateBlankProject: () => void;
  onDeleteProject: (id: string) => void;
  onCopyAssembledHtml: () => void;
  copiedFullHtml: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const ProjectSidebar: React.FC<ProjectSidebarProps> = ({
  projects,
  activeProjectId,
  onSelectProject,
  onCreateBlankProject,
  onDeleteProject,
  onCopyAssembledHtml,
  copiedFullHtml,
  isDark,
  onToggleTheme,
}) => {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  return (
    <aside
      aria-label="Saved Websites"
      className="flex h-full w-60 shrink-0 flex-col border-r border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          Your Websites ({projects.length})
        </span>
        <button
          type="button"
          onClick={onCreateBlankProject}
          className="inline-flex whitespace-nowrap shrink-0 items-center gap-1 rounded-md bg-blue-600 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>New Site</span>
        </button>
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto p-2" aria-label="Website list">
        <ul className="space-y-1">
          {projects.map((project) => {
            const isActive = project.id === activeProjectId;
            const isConfirming = confirmDeleteId === project.id;

            return (
              <li key={project.id}>
                <div
                  className={`group flex items-center justify-between gap-2 rounded-md px-3 py-2 text-sm transition-colors ${
                    isActive
                      ? 'bg-white font-medium text-slate-900 shadow-xs ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-100 dark:ring-slate-800'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900/60 dark:hover:text-slate-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    className="min-w-0 flex-1 text-left focus-visible:outline-none"
                  >
                    <div className="truncate">{project.name}</div>
                    <div className="mt-0.5 truncate text-xs font-normal text-slate-400 dark:text-slate-500">
                      {project.mode === 'single' ? 'Single HTML' : 'HTML · CSS · JS'}
                    </div>
                  </button>

                  {projects.length > 1 && (
                    <div className="shrink-0">
                      {isConfirming ? (
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteProject(project.id);
                            setConfirmDeleteId(null);
                          }}
                          onBlur={() => setConfirmDeleteId(null)}
                          className="whitespace-nowrap rounded bg-red-600 px-2 py-1 text-[11px] font-medium text-white hover:bg-red-700"
                        >
                          Confirm
                        </button>
                      ) : (
                        <button
                          type="button"
                          aria-label={`Delete ${project.name}`}
                          onClick={() => setConfirmDeleteId(project.id)}
                          className="rounded p-1 text-slate-400 opacity-0 transition-opacity hover:bg-slate-200 hover:text-red-600 group-hover:opacity-100 focus-visible:opacity-100 dark:hover:bg-slate-800 dark:hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="space-y-2 border-t border-slate-200 p-3 dark:border-slate-800">
        <button
          type="button"
          onClick={onCopyAssembledHtml}
          className="flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {copiedFullHtml ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>Copied Full HTML</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Assembled HTML</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className="flex w-full whitespace-nowrap shrink-0 items-center justify-between rounded-md px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100"
        >
          <span>{isDark ? 'Dark Theme' : 'Light Theme'}</span>
          {isDark ? (
            <Moon className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Sun className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </aside>
  );
};
