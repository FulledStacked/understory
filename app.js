const PROJECTS = [
  {
    name: "Fieldnotes",
    description: "A local-first journal that writes to markdown files on your machine. No account, no cloud, no lock-in.",
    tags: ["writing", "local-first", "app"],
    url: "https://FulledStacked.github.io/fieldnotes/"
  },
  {
    name: "Cairn",
    description: "A bookmark manager that lives in your browser. Save, tag, search. Export to HTML or JSON whenever you want.",
    tags: ["utility", "local-first", "app"],
    url: "https://FulledStacked.github.io/cairn/"
  },
  {
    name: "Loom",
    description: "A tiny static site generator. Markdown in, HTML out. Single file, zero config, works offline.",
    tags: ["cli", "static-site", "tool"],
    url: "https://FulledStacked.github.io/loom/"
  },
  {
    name: "Moss",
    description: "A colour palette builder with WCAG contrast checks. Export to CSS, Tailwind, or Figma tokens.",
    tags: ["design", "tool", "accessibility"],
    url: "url: "https://FulledStacked.github.io/moss/""
  },
  {
    name: "Kiln",
    description: "A tiny local database for web apps. A small wrapper around IndexedDB with a JSON-shaped API.",
    tags: ["library", "local-first", "storage"],
    url: "https://github.com/FulledStacked/kiln"
  },
  {
    name: "Hush",
    description: "A minimal focus timer. One file, offline, no tracking. Closes when you're done.",
    tags: ["utility", "focus", "app"],
    url: "https://github.com/FulledStacked/hush"
  },
  {
    name: "Understory CSS",
    description: "A small, opinionated CSS starter. ~3KB, no build step, aesthetic first.",
    tags: ["css", "starter", "library"],
    url: "https://github.com/FulledStacked/understory-css"
  }
];

function renderProjects() {
  const list = document.getElementById("project-list");
  if (!list) return;
  list.innerHTML = PROJECTS.map(p => `
    <li>
      <a class="project-item" href="${escapeHtml(p.url)}" target="_blank" rel="noopener">
        <span class="project-num"></span>
        <div class="project-body">
          <h3>${escapeHtml(p.name)}</h3>
          <p>${escapeHtml(p.description)}</p>
          <div class="project-tags">
            ${(p.tags || []).map(t => `<span>${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
        <span class="project-cta">Open →</span>
      </a>
    </li>
  `).join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

document.getElementById("year").textContent = new Date().getFullYear();
renderProjects();
