import { SiteProject } from '../types';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getConsoleBridgeScript(channelId: string): string {
  return `<script data-pageforge-bridge="true">
(function() {
  var channel = ${JSON.stringify(channelId)};
  function serialize(args) {
    return Array.prototype.slice.call(args).map(function(arg) {
      if (arg === null) return 'null';
      if (arg === undefined) return 'undefined';
      if (typeof arg === 'object') {
        try { return JSON.stringify(arg); } catch (e) { return String(arg); }
      }
      return String(arg);
    }).join(' ');
  }
  function emit(level, message) {
    try {
      window.parent.postMessage({
        source: 'pageforge-preview',
        channel: channel,
        level: level,
        message: message
      }, '*');
    } catch (e) {}
  }
  ['log', 'info', 'warn', 'error'].forEach(function(level) {
    var orig = console[level];
    console[level] = function() {
      emit(level, serialize(arguments));
      if (orig) return orig.apply(console, arguments);
    };
  });
  window.addEventListener('error', function(event) {
    var msg = event.message || 'Runtime error';
    if (event.lineno) {
      msg += ' (line ' + event.lineno + ')';
    }
    emit('error', msg);
  });
  window.addEventListener('unhandledrejection', function(event) {
    emit('error', 'Unhandled promise rejection: ' + String(event.reason));
  });
})();
</script>`;
}

export function looksLikeFullHtmlDocument(code: string): boolean {
  const trimmed = code.trim().toLowerCase();
  return (
    trimmed.startsWith('<!doctype') ||
    trimmed.startsWith('<html') ||
    /<head[\s>]/i.test(code) ||
    /<body[\s>]/i.test(code)
  );
}

export function assembleDocument(
  project: SiteProject,
  options: { injectBridge: boolean; channelId?: string }
): string {
  const tailwindTag = project.enableTailwindCdn
    ? '  <script src="https://cdn.tailwindcss.com"></script>\n'
    : '';
  const bridgeTag =
    options.injectBridge && options.channelId
      ? getConsoleBridgeScript(options.channelId)
      : '';

  if (project.mode === 'single') {
    const raw = project.singleFileHtml || '';
    if (looksLikeFullHtmlDocument(raw)) {
      let doc = raw;

      if (tailwindTag && !doc.includes('cdn.tailwindcss.com')) {
        if (/<\/head>/i.test(doc)) {
          doc = doc.replace(/<\/head>/i, `${tailwindTag}</head>`);
        } else if (/<body[\s>]/i.test(doc)) {
          doc = doc.replace(/<body/i, `<head>\n${tailwindTag}</head>\n<body`);
        }
      }

      if (bridgeTag) {
        if (/<head[^>]*>/i.test(doc)) {
          doc = doc.replace(/<head([^>]*)>/i, `<head$1>\n${bridgeTag}`);
        } else if (/<body[^>]*>/i.test(doc)) {
          doc = doc.replace(/<body([^>]*)>/i, `<body$1>\n${bridgeTag}`);
        } else {
          doc = `${bridgeTag}\n${doc}`;
        }
      }

      return doc;
    }

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtmlAttr(project.title || project.name)}</title>
  <meta name="description" content="${escapeHtmlAttr(project.description || '')}" />
${tailwindTag}${bridgeTag}</head>
<body>
${raw}
</body>
</html>`;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtmlAttr(project.title || project.name)}</title>
  <meta name="description" content="${escapeHtmlAttr(project.description || '')}" />
${tailwindTag}${bridgeTag}  <style>
${project.css}
  </style>
</head>
<body>
${project.html}
  <script>
${project.js}
  </script>
</body>
</html>`;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function countLines(text: string): number {
  if (!text) return 1;
  return text.split('\n').length;
}
