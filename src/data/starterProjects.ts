import { StarterTemplate } from '../types';

export const STARTER_TEMPLATES: StarterTemplate[] = [
  {
    id: 'northstar-studio',
    name: 'Northstar Architecture',
    category: 'Editorial Landing',
    summary: 'Clean architectural studio homepage with structured grid and interactive inquiry form.',
    project: {
      name: 'Northstar Architecture',
      mode: 'split',
      title: 'Northstar Architecture — Spatial Design & Civic Buildings',
      description: 'Independent architectural practice focused on civic spaces, timber engineering, and adaptive reuse.',
      enableTailwindCdn: false,
      html: `<header class="site-header">
  <a href="#" class="brand">Northstar</a>
  <nav class="nav-links">
    <a href="#work">Selected Work</a>
    <a href="#practice">Practice</a>
    <a href="#contact">Contact</a>
  </nav>
  <a href="#contact" class="header-cta">Start a Project</a>
</header>

<main>
  <section class="hero">
    <p class="kicker">Zurich &amp; Copenhagen · Architectural Practice</p>
    <h1>Measured spaces built for permanence and daylight.</h1>
    <p class="lead">
      We design civic libraries, timber workspaces, and adaptive cultural buildings across Northern Europe.
    </p>
    <div class="hero-actions">
      <a href="#work" class="btn-primary">View Portfolio</a>
      <a href="#practice" class="btn-secondary">Our Approach</a>
    </div>
  </section>

  <section id="work" class="projects-section">
    <div class="section-head">
      <h2>Selected Commissions</h2>
      <span>2023 — 2026</span>
    </div>
    <div class="project-grid">
      <article class="project-card">
        <div class="project-meta">Civic · Basel · 2025</div>
        <h3>Rhine Timber Conservatory</h3>
        <p>Cross-laminated spruce structure housing a public botanical archive and reading hall.</p>
      </article>
      <article class="project-card">
        <div class="project-meta">Adaptive Reuse · Aarhus · 2024</div>
        <h3>Harbor Foundry Commons</h3>
        <p>Conversion of a 1920s maritime workshop into sunlit studio offices and a neighborhood gallery.</p>
      </article>
      <article class="project-card">
        <div class="project-meta">Residential · Oslo · 2024</div>
        <h3>Fjord Courtyard Houses</h3>
        <p>Twelve low-carbon brick residences arranged around sheltered communal gardens.</p>
      </article>
    </div>
  </section>

  <section id="contact" class="contact-section">
    <div class="contact-copy">
      <h2>Commission Inquiry</h2>
      <p>Share your site brief and timeline. A partner responds within two business days.</p>
    </div>
    <form id="inquiry-form" class="inquiry-form">
      <label>
        <span>Name</span>
        <input type="text" name="name" required placeholder="Elena Lindqvist" />
      </label>
      <label>
        <span>Email</span>
        <input type="email" name="email" required placeholder="elena@example.com" />
      </label>
      <label>
        <span>Project Brief</span>
        <textarea name="brief" rows="3" required placeholder="Civic renovation, ~1,800 sqm, target 2027"></textarea>
      </label>
      <button type="submit" class="btn-primary">Send Inquiry</button>
      <p id="form-status" class="form-status" aria-live="polite"></p>
    </form>
  </section>
</main>

<footer class="site-footer">
  <span>Northstar Architecture</span>
  <span>hello@northstar-arch.example</span>
</footer>`,
      css: `*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --bg: #fafaf9;
  --surface: #ffffff;
  --ink: #18181b;
  --muted: #52525b;
  --border: #e4e4e7;
  --accent: #1d4ed8;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background: var(--bg);
  color: var(--ink);
  line-height: 1.6;
}

.site-header {
  max-width: 1120px;
  margin: 0 auto;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  border-bottom: 1px solid var(--border);
}

.brand {
  font-weight: 700;
  font-size: 1.125rem;
  letter-spacing: -0.02em;
  color: var(--ink);
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 28px;
}

.nav-links a {
  font-size: 0.9rem;
  color: var(--muted);
  text-decoration: none;
}

.nav-links a:hover {
  color: var(--ink);
}

.header-cta, .btn-primary {
  display: inline-block;
  background: var(--ink);
  color: #ffffff;
  padding: 10px 18px;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  border: none;
  cursor: pointer;
}

.header-cta:hover, .btn-primary:hover {
  background: var(--accent);
}

.btn-secondary {
  display: inline-block;
  padding: 10px 18px;
  border-radius: 6px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--ink);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
}

main {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 24px;
}

.hero {
  padding: 80px 0 64px;
  border-bottom: 1px solid var(--border);
}

.kicker {
  font-size: 0.85rem;
  color: var(--muted);
  margin-bottom: 16px;
}

.hero h1 {
  font-size: clamp(2.1rem, 4.5vw, 3.5rem);
  line-height: 1.12;
  letter-spacing: -0.03em;
  max-width: 16ch;
  margin-bottom: 20px;
}

.lead {
  font-size: 1.125rem;
  color: var(--muted);
  max-width: 54ch;
  margin-bottom: 32px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.projects-section {
  padding: 64px 0;
  border-bottom: 1px solid var(--border);
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 32px;
  font-size: 0.9rem;
  color: var(--muted);
}

.section-head h2 {
  font-size: 1.5rem;
  color: var(--ink);
  letter-spacing: -0.02em;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}

.project-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 24px;
}

.project-meta {
  font-size: 0.8rem;
  color: var(--muted);
  margin-bottom: 10px;
}

.project-card h3 {
  font-size: 1.125rem;
  margin-bottom: 8px;
}

.project-card p {
  font-size: 0.925rem;
  color: var(--muted);
}

.contact-section {
  padding: 64px 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 40px;
  align-items: start;
}

.contact-copy h2 {
  font-size: 1.5rem;
  margin-bottom: 10px;
}

.contact-copy p {
  color: var(--muted);
}

.inquiry-form {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.inquiry-form label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.85rem;
  font-weight: 500;
}

.inquiry-form input,
.inquiry-form textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: 6px;
  font: inherit;
  color: var(--ink);
  background: var(--bg);
}

.form-status {
  font-size: 0.85rem;
  color: #15803d;
  min-height: 1.25em;
}

.site-footer {
  max-width: 1120px;
  margin: 0 auto;
  padding: 28px 24px 48px;
  border-top: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: var(--muted);
}

@media (max-width: 640px) {
  .nav-links {
    display: none;
  }
}`,
      js: `const form = document.getElementById('inquiry-form');
const statusEl = document.getElementById('form-status');

if (form && statusEl) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get('name');
    statusEl.textContent = 'Thank you, ' + name + '. Your project brief has been recorded.';
    console.log('Inquiry submitted by:', name);
    form.reset();
  });
}`,
      singleFileHtml: '',
    },
  },
  {
    id: 'kestrel-product',
    name: 'Kestrel Billing Page',
    category: 'SaaS Product',
    summary: 'Single-file HTML document with interactive monthly/annual billing toggle.',
    project: {
      name: 'Kestrel Billing Page',
      mode: 'single',
      title: 'Kestrel — Automated Invoicing for Independent Studios',
      description: 'Clean pricing and product overview built in a single self-contained HTML file.',
      enableTailwindCdn: false,
      html: '',
      css: '',
      js: '',
      singleFileHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Kestrel — Automated Invoicing</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: #ffffff;
      color: #0f172a;
      line-height: 1.6;
    }
    .wrap { max-width: 960px; margin: 0 auto; padding: 48px 24px; }
    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 24px;
      border-bottom: 1px solid #e2e8f0;
      margin-bottom: 56px;
    }
    .logo { font-weight: 700; font-size: 1.1rem; }
    .hero { text-align: center; max-width: 640px; margin: 0 auto 48px; }
    h1 { font-size: 2.4rem; letter-spacing: -0.03em; line-height: 1.15; margin-bottom: 14px; }
    .sub { color: #475569; font-size: 1.05rem; margin-bottom: 28px; }
    .toggle-group {
      display: inline-flex;
      background: #f1f5f9;
      padding: 4px;
      border-radius: 8px;
      gap: 4px;
    }
    .toggle-btn {
      border: none;
      background: transparent;
      padding: 8px 16px;
      border-radius: 6px;
      font-size: 0.875rem;
      font-weight: 600;
      color: #475569;
      cursor: pointer;
    }
    .toggle-btn.active {
      background: #ffffff;
      color: #0f172a;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
    }
    .plans {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 24px;
    }
    .plan {
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 28px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .plan.featured { border-color: #2563eb; }
    .plan h2 { font-size: 1.1rem; margin-bottom: 6px; }
    .plan-desc { font-size: 0.9rem; color: #64748b; margin-bottom: 20px; }
    .price { font-size: 2.25rem; font-weight: 700; font-variant-numeric: tabular-nums; margin-bottom: 20px; }
    .price span { font-size: 0.9rem; font-weight: 400; color: #64748b; }
    ul { list-style: none; margin-bottom: 24px; color: #334155; font-size: 0.9rem; }
    li { padding: 6px 0; border-bottom: 1px solid #f1f5f9; }
    .cta {
      width: 100%;
      padding: 11px 16px;
      border-radius: 6px;
      border: 1px solid #cbd5e1;
      background: #ffffff;
      font-weight: 600;
      cursor: pointer;
    }
    .plan.featured .cta {
      background: #2563eb;
      border-color: #2563eb;
      color: #ffffff;
    }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="logo">Kestrel</div>
      <div style="font-size: 0.875rem; color: #475569;">Independent Studio Billing</div>
    </header>
    <section class="hero">
      <h1>Predictable invoicing without spreadsheet overhead.</h1>
      <p class="sub">Automated client retainers, multi-currency tax summaries, and clean PDF receipts.</p>
      <div class="toggle-group" role="group" aria-label="Billing interval">
        <button class="toggle-btn active" data-billing="monthly">Monthly</button>
        <button class="toggle-btn" data-billing="annual">Annual (Save 20%)</button>
      </div>
    </section>
    <section class="plans">
      <div class="plan">
        <div>
          <h2>Solo Practice</h2>
          <p class="plan-desc">For independent consultants</p>
          <div class="price" data-monthly="19" data-annual="15">$19 <span>/ month</span></div>
          <ul>
            <li>Up to 25 active clients</li>
            <li>Automated payment reminders</li>
            <li>CSV &amp; PDF ledger export</li>
          </ul>
        </div>
        <button class="cta" onclick="selectPlan('Solo Practice')">Choose Solo</button>
      </div>
      <div class="plan featured">
        <div>
          <h2>Studio Team</h2>
          <p class="plan-desc">For growing design &amp; engineering teams</p>
          <div class="price" data-monthly="49" data-annual="39">$49 <span>/ month</span></div>
          <ul>
            <li>Unlimited active clients</li>
            <li>Multi-currency tax reporting</li>
            <li>Team approval workflows</li>
          </ul>
        </div>
        <button class="cta" onclick="selectPlan('Studio Team')">Choose Studio</button>
      </div>
    </section>
  </div>
  <script>
    const buttons = document.querySelectorAll('.toggle-btn');
    const prices = document.querySelectorAll('.price');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.billing;
        prices.forEach((p) => {
          const val = p.dataset[mode];
          p.innerHTML = '$' + val + ' <span>/ month</span>';
        });
      });
    });
    function selectPlan(name) {
      console.log('Selected plan:', name);
    }
  </script>
</body>
</html>`,
    },
  },
  {
    id: 'blank-paste',
    name: 'Blank Paste Workspace',
    category: 'Empty Starter',
    summary: 'Clean slate ready for pasting your existing HTML, CSS, and JavaScript code.',
    project: {
      name: 'My Website',
      mode: 'single',
      title: 'My Website',
      description: 'Built from existing code in PageForge.',
      enableTailwindCdn: false,
      html: `<main class="container">
  <h1>Hello World</h1>
  <p>Paste your HTML, CSS, and JS code in the editor to build your website.</p>
</main>`,
      css: `body {
  font-family: system-ui, sans-serif;
  margin: 0;
  padding: 48px 24px;
  color: #0f172a;
}

.container {
  max-width: 720px;
  margin: 0 auto;
}`,
      js: `console.log('Site initialized');`,
      singleFileHtml: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My Website</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      max-width: 760px;
      margin: 64px auto;
      padding: 0 24px;
      color: #0f172a;
      line-height: 1.6;
    }
    h1 {
      font-size: 2rem;
      margin-bottom: 12px;
    }
    p {
      color: #475569;
    }
  </style>
</head>
<body>
  <h1>Paste your code here</h1>
  <p>Replace this starter document with your own HTML, CSS, and JavaScript code—or upload a file using the toolbar above.</p>
</body>
</html>`,
    },
  },
];
