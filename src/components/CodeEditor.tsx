import React, { useRef, useState } from 'react';
import { Check, Copy, FileUp, RotateCcw, Sparkles } from 'lucide-react';
import { ActiveFile, EditorMode } from '../types';
import { countLines, formatBytes, looksLikeFullHtmlDocument } from '../utils/siteBuilder';

interface CodeEditorProps {
  mode: EditorMode;
  activeFile: ActiveFile;
  onActiveFileChange: (file: ActiveFile) => void;
  onModeChange: (mode: EditorMode) => void;
  html: string;
  css: string;
  js: string;
  singleFileHtml: string;
  onChangeCode: (field: 'html' | 'css' | 'js' | 'singleFileHtml', value: string) => void;
  onImportFiles: (files: FileList) => void;
  onConvertSplitHtmlToSingle: () => void;
}

const FILE_LABELS: Record<ActiveFile, string> = {
  html: 'index.html',
  css: 'styles.css',
  js: 'script.js',
};

const PLACEHOLDERS: Record<'html' | 'css' | 'js' | 'singleFileHtml', string> = {
  html: 'Paste your HTML body markup here (e.g. <header>, <main>, <section>)...',
  css: 'Paste your CSS styles here...',
  js: 'Paste your JavaScript here...',
  singleFileHtml: 'Paste a complete <!DOCTYPE html> document or any HTML snippet...',
};

export const CodeEditor: React.FC<CodeEditorProps> = ({
  mode,
  activeFile,
  onActiveFileChange,
  onModeChange,
  html,
  css,
  js,
  singleFileHtml,
  onChangeCode,
  onImportFiles,
  onConvertSplitHtmlToSingle,
}) => {
  const [copied, setCopied] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const gutterRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentField: 'html' | 'css' | 'js' | 'singleFileHtml' =
    mode === 'single' ? 'singleFileHtml' : activeFile;

  const currentValue =
    currentField === 'singleFileHtml'
      ? singleFileHtml
      : currentField === 'html'
        ? html
        : currentField === 'css'
          ? css
          : js;

  const lineCount = countLines(currentValue);
  const byteSize = new Blob([currentValue]).size;
  const showFullDocNotice =
    mode === 'split' && activeFile === 'html' && looksLikeFullHtmlDocument(html);

  const handleScroll = () => {
    if (gutterRef.current && textareaRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = currentValue.slice(0, start) + '  ' + currentValue.slice(end);
      onChangeCode(currentField, updated);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 2;
          textareaRef.current.selectionEnd = start + 2;
        }
      });
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onImportFiles(e.dataTransfer.files);
    }
  };

  return (
    <section
      aria-label="Code Editor"
      className="flex h-full min-h-0 flex-col bg-white dark:bg-slate-900"
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      {/* Editor Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-2.5 dark:border-slate-800">
        <div className="flex items-center gap-3">
          {mode === 'split' ? (
            <div
              className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800"
              role="tablist"
              aria-label="Source files"
            >
              {(['html', 'css', 'js'] as ActiveFile[]).map((fileKey) => (
                <button
                  key={fileKey}
                  type="button"
                  role="tab"
                  aria-selected={activeFile === fileKey}
                  onClick={() => onActiveFileChange(fileKey)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    activeFile === fileKey
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {FILE_LABELS[fileKey]}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
              <span className="whitespace-nowrap shrink-0 rounded-md bg-white px-3 py-1.5 text-xs font-medium text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100">
                index.html (Full Document)
              </span>
            </div>
          )}

          <div className="hidden items-center gap-1 rounded-lg bg-slate-100 p-1 sm:flex dark:bg-slate-800">
            <button
              type="button"
              onClick={() => onModeChange('single')}
              className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                mode === 'single'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Single File
            </button>
            <button
              type="button"
              onClick={() => onModeChange('split')}
              className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                mode === 'split'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              HTML / CSS / JS
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".html,.htm,.css,.js,.txt"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                onImportFiles(e.target.files);
                e.target.value = '';
              }
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Upload Code</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onChangeCode(currentField, '')}
            title="Clear current editor tab"
            className="inline-flex whitespace-nowrap shrink-0 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Helpful detection banner when user pastes full HTML document inside split HTML tab */}
      {showFullDocNotice && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-200 bg-blue-50 px-4 py-2 text-xs text-blue-900 dark:border-blue-900/50 dark:bg-blue-950/50 dark:text-blue-200">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span>Full HTML document detected in the HTML tab.</span>
          </div>
          <button
            type="button"
            onClick={onConvertSplitHtmlToSingle}
            className="whitespace-nowrap shrink-0 rounded-md bg-blue-600 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-blue-700"
          >
            Switch to Single-File Mode
          </button>
        </div>
      )}

      {/* Code Surface */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {isDragging && (
          <div className="pointer-events-none absolute inset-2 z-10 flex items-center justify-center rounded-lg border-2 border-dashed border-blue-500 bg-blue-50/90 text-sm font-medium text-blue-800 dark:bg-slate-900/90 dark:text-blue-200">
            Drop .html, .css, or .js files to load them into your site
          </div>
        )}

        {/* Line Number Gutter */}
        <div
          ref={gutterRef}
          aria-hidden="true"
          className="w-12 shrink-0 select-none overflow-hidden border-r border-slate-200 bg-slate-50 py-3 pr-2.5 text-right font-mono text-xs leading-6 text-slate-400 tabular-nums dark:border-slate-800 dark:bg-slate-950 dark:text-slate-600"
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          aria-label={`Edit ${currentField}`}
          value={currentValue}
          onChange={(e) => onChangeCode(currentField, e.target.value)}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          placeholder={PLACEHOLDERS[currentField]}
          className="code-input h-full w-full flex-1 resize-none border-0 bg-white px-4 py-3 font-mono text-[13px] leading-6 text-slate-900 outline-none placeholder:text-slate-400 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-600"
        />
      </div>

      {/* Quiet Unboxed Footer Metadata */}
      <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-500 tabular-nums dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        <div className="flex items-center gap-2">
          <span>{mode === 'single' ? 'Single HTML File' : FILE_LABELS[activeFile]}</span>
          <span aria-hidden="true">·</span>
          <span>{lineCount} lines</span>
          <span aria-hidden="true">·</span>
          <span>{formatBytes(byteSize)}</span>
        </div>
        <span className="hidden sm:inline">Tab indents 2 spaces · Drop files to import</span>
      </div>
    </section>
  );
};
