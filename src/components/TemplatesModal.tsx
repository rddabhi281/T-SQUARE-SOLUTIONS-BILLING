import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { STARTER_TEMPLATES } from '../data/starterProjects';
import { StarterTemplate } from '../types';

interface TemplatesModalProps {
  onSelectTemplate: (template: StarterTemplate) => void;
  onClose: () => void;
}

export const TemplatesModal: React.FC<TemplatesModalProps> = ({
  onSelectTemplate,
  onClose,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="templates-modal-title"
    >
      <div
        className="w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2
              id="templates-modal-title"
              className="text-lg font-semibold text-slate-900 dark:text-slate-100"
            >
              Starter Templates
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Create a new website tab from a structured template or a blank paste workspace.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close templates"
            className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-1">
          {STARTER_TEMPLATES.map((template) => (
            <div
              key={template.id}
              className="flex flex-col justify-between gap-4 rounded-lg border border-slate-200 p-4 sm:flex-row sm:items-center dark:border-slate-800"
            >
              <div className="min-w-0">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {template.category}
                  <span aria-hidden="true"> · </span>
                  {template.project.mode === 'single' ? 'Single HTML File' : 'HTML / CSS / JS'}
                </div>
                <h3 className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {template.name}
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {template.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onSelectTemplate(template);
                  onClose();
                }}
                className="whitespace-nowrap shrink-0 rounded-md bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-600 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-blue-600 dark:hover:text-white"
              >
                Create From Template
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
