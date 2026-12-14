import type { Project } from "./content/projects.ts"

// Shared two-part studio symbol. See SOURCES.md for the five public identities.
// A 64-unit grid fits everything from the tour pager to the project detail.
const studioMark = `<path d="M12.16 21.26 14.64 19.83 29.52 28.42 29.52 11.24 32 9.81 34.48 11.24 34.48 31.28 29.52 34.15 17.12 26.99 17.12 41.31 12.16 44.17Z"/>
  <path fill="var(--right-stroke,currentColor)" d="M49.36 19.83 51.84 21.26 51.84 44.17 34.48 54.19 34.48 48.36 46.87 41.31 46.87 35.2 33.43 35.2 36.3 30.23 46.87 30.23 46.88 21.26Z"/>`

const artwork: Record<Project["name"],string> = {
  // Ondra's handwritten mark, using the proportions and ink of ai.ntars.cn.
  Ondra: `<path fill-rule="evenodd" d="M37.35 32.94C37.13 32.87 36.94 32.8 36.72 32.73 36.23 32.56 35.77 32.4 35.29 32.22 34.6 31.95 34.12 31.31 34.14 30.59
    34.16 29.55 35.18 28.75 36.17 29.03 36.66 29.17 37.15 29.34 37.64 29.5 37.91 29.59 38.23 29.71 38.5 29.8
    38.66 29.34 38.85 28.86 39 28.4 39.7 26.41 40.48 24.42 41.12 22.37 41.29 21.81 41.39 21.24 41.53 20.66
    41.69 19.97 41.65 18.95 41.43 18.3 41 17 39.71 16.99 38.63 17.28 37.93 17.46 37.23 17.87 36.57 18.18
    33.28 19.87 30.33 22.02 27.13 25.29 26.07 26.47 24.78 28.12 23.9 29.45 22.71 31.24 21.8 32.76 20.98 34.75
    20.54 35.83 20.07 36.92 19.73 38.05 19.66 38.3 19.54 38.69 19.46 38.95 19.32 39.57 19.03 40.08 18.38 40.32
    17.71 40.56 16.96 40.4 16.48 39.9 15.96 39.37 15.87 38.58 16.12 37.93 16.45 36.82 16.81 35.78 17.22 34.7
    17.83 33.13 18.61 31.55 19.42 30.07 20.18 28.67 21.03 27.48 21.92 26.2 22.53 25.36 23.29 24.45 23.96 23.67
    27.23 20.02 30.6 17.25 34.55 15.37 35.38 14.98 36.23 14.62 37.11 14.31 38.23 13.92 39.07 13.76 40.23 13.79
    41.91 13.92 43.58 14.73 44.33 16.26 45.43 19.23 45.16 21.51 43.87 25.09 43.23 27.02 42.44 29.01 41.8 30.91
    42.45 31.14 43.1 31.36 43.75 31.59 44.17 31.75 44.59 31.94 44.8 32.36 45.43 33.46 44.75 34.64 43.63 34.86
    43.28 34.95 42.91 34.84 42.57 34.73 41.9 34.5 41.3 34.27 40.63 34.04 40.59 34.07 38.49 40.23 38.36 40.82
    38.22 41.49 38.16 42.18 38.22 42.8 38.26 43.26 38.32 43.73 38.47 44.07 38.98 45.21 39.48 45.71 40.59 46.32
    41.57 46.84 42.72 46.79 43.65 46.54 44.32 46.35 44.75 46 44.82 45.95 45.37 45.58 45.3 45.61 45.67 45.44
    46.7 44.94 48.13 45.75 48.07 47.18 48.02 47.66 47.78 48.03 47.25 48.5 46.98 48.68 46.74 48.89 46.52 49.03
    45.16 49.78 44.59 49.93 43.3 50.18 43.04 50.23 42.75 50.2 42.43 50.24 41.12 50.18 39.89 49.93 38.74 49.29
    37.57 48.64 36.7 47.84 35.95 46.7 35.23 45.49 34.89 44.53 34.75 43.19 34.7 42.16 34.68 41.62 34.98 40.3
    35.13 39.4 35.38 38.56 35.68 37.68 36.16 36.21 36.75 34.74 37.24 33.27 37.26 33.2 37.32 33.03 37.35 32.94Z"/>`,
  // A strip of silk folds into an S with the rhythm of a pair of brackets.
  Serica: `<path fill="var(--turn)" d="M10 27 27 10h23l-17 17H20l23.6 8L53 39 37 55H13l17-17h10L18 31Z"/>
    <path d="M9.5 26.4 25.3 10.7a5 5 0 0 1 3.6-1.5h24.5L38 24.7a5 5 0 0 1-3.6 1.5H18.6l9.2 7.1-15-2.2c-2.8-.5-4.5-2.9-3.3-4.7Z"/>
    <path fill="var(--silk)" d="m12.7 30.9 28.8 4.5-6.8-9.2 16.5 6.9c2.6 1.1 4.6 3.5 2.6 5.3L42 44l-24-9.4Z"/>
    <path d="M10.6 54.8 26 39.3a5 5 0 0 1 3.6-1.5h15.8l-9.2-7.1 15 2.2c2.8.5 4.5 2.9 3.3 4.7L38.7 53.3a5 5 0 0 1-3.6 1.5Z"/>`,
  Xael: studioMark,
  // Chinese localization: two sheets carrying a Latin and a Chinese glyph.
  "lmstudio-zh-cn": `<rect x="7" y="9" width="33" height="34" rx="8" fill="var(--paper)"/>
    <path d="m14 33 7.2-16h3.3l7 16h-4.6l-1.2-3.7h-6.1L18.2 33Zm6.7-7h4l-2-5Z" fill="var(--print)"/>
    <path d="M31 22h18a8 8 0 0 1 8 8v16c0 4.5-3.5 8-8 8H38l-9 4.5V54c-4 0-7-3.6-7-8V31a9 9 0 0 1 9-9Z"/>
    <path d="m38 28 2 3m-11 2h21m-17 2q5 10 16 13m-4-14q-3 9-15 14" stroke="var(--print)" stroke-width="3.3" stroke-linecap="round" fill="none"/>`,
  // Kernel and orbit. The research project has its own mark, separate from the site wordmark.
  "Taycho-OS": `<circle cx="32" cy="32" r="17" fill="var(--planet)"/>
    <path d="M45 21a17 17 0 0 0-25.6 22.5A20 20 0 0 1 45 21Z"/>
    <path d="M17 29C0 45 8 51 34 39s33-29 10-23c17-1.8 7 9-12 18S8 42 17 29Z"/>
    <circle cx="48" cy="43" r="3.1" fill="var(--sun)"/><circle cx="13" cy="18" r="1.8"/>`,
  // Isometric terrain block with a launch triangle.
  TapMC: `<path d="m32 6 23.5 12.5v27L32 58 8.5 45.5v-27Z" fill="var(--earth)"/>
    <path d="m32 31 23.5-12.5v27L32 58Z" fill="var(--soil)"/>
    <path d="M8.5 18.5 32 6l23.5 12.5L32 32Z" fill="var(--grass)"/>
    <path d="M8.5 18.5 32 31v10l-6-3v-3.3l-6-3.2V37l-6-3.2v-5.3l-5.5-3Zm23.5 12.6 23.5-12.6v10l-7.5 4v-3.3l-9 4.9v3.3L32 41Z" fill="var(--moss)"/>
    <path d="m27 12 15.5 6.5L27 25Z"/>`,
  // Home cut into a private cloud.
  Relax: `<path fill="var(--cloud)" d="M18 45C1 43 6 20 19 20c3-10 24-12 27 4 15-1 17 21 2 21Z"/>
    <path fill="var(--roof)" d="m9 41 19-16a6 6 0 0 1 8 0l19 16-6 4-17-15-17 15Z"/>
    <path d="M16 42.5 32 29l16 13.5v7a4 4 0 0 1-4 4H36v-9a4 4 0 0 0-8 0v9h-8a4 4 0 0 1-4-4Z"/>`,
  // Tool case with a nova clasp.
  NovaKit: `<path d="M23 22v-5a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v5" fill="none" stroke="currentColor" stroke-width="5"/>
    <rect x="7" y="19" width="50" height="34" rx="7"/>
    <path fill="var(--lid)" d="M7 26q0-7 7-7h36q7 0 7 7v5a53 53 0 0 1-50 0Z"/>
    <path fill="var(--flare)" d="M32 22q2.6 11.3 14 14-11.4 2.7-14 14-2.6-11.3-14-14 11.4-2.7 14-14Z"/>`,
  // Visual editor: a drawn corner, selection handles, and a pointer.
  "Flutter-IDE": `<path d="M14 42V15h29" fill="none" stroke="var(--tool)" stroke-width="3.8"/>
    <g fill="var(--tool)"><rect x="9" y="10" width="10" height="10" rx="2"/><rect x="38" y="10" width="10" height="10" rx="2"/><rect x="9" y="37" width="10" height="10" rx="2"/></g>
    <path d="M24 24 55 36 43 40l9 9-5 5-9-9-4 11Z"/>
    <path fill="var(--accent-fold)" d="m24 24 19 16 12-4Z"/>`,
  Apex: studioMark,
  Desop: `<path fill="none" stroke="currentColor" stroke-width="4.4" d="M18 14v36 M34.8 16.2a15.8 15.8 0 0 1 0 31.6"/>`,
  Webroit: `<g fill="none" stroke="currentColor" stroke-width="4.27">
    <rect x="18.67" y="8" width="26.66" height="48" rx="6.67"/>
    <path d="M26.67 49.33h10.66" stroke-linecap="round"/>
    <circle cx="32" cy="24" r="5.87" stroke="var(--lens)" stroke-width="3.73"/>
  </g>`,
  // Two platforms exchange builds in both directions.
  Wacmin: `<path fill="var(--outbound)" d="m7 36 7.5-20a4 4 0 0 1 4-2.6h16V6l17 13.6-17 13.8V25H21Z"/>
    <path fill="var(--inbound)" d="m57 28-7.5 20a4 4 0 0 1-4 2.6h-16V58l-17-13.6 17-13.8V39H43Z"/>`,
  // A portal rising from an open book.
  Amphoreus: `<path d="M14 39V26a18 18 0 1 1 36 0v13l-5 .6V26a13 13 0 1 0-26 0v13.6Z"/>
    <path d="M7 38q16 0 25 9 9-9 25-9v10q-14 0-25 8Q21 48 7 48Z" fill="var(--pages)"/>
    <path d="M32 18q1.4 10.6 10.5 12Q33.4 31.4 32 42q-1.4-10.6-10.5-12Q30.6 28.6 32 18Z"/>
    <path d="M7 38q16 0 25 9v9Q21 48 7 48Z"/>`,
  // Source control branches growing into an approval tick.
  "Gitrule-skill": `<g fill="none" stroke="currentColor" stroke-width="5.1" stroke-linecap="round">
      <path d="M17 19v24m0-9c0-14 27-4 27-16"/><circle cx="17" cy="14" r="5"/><circle cx="44" cy="14" r="5"/><circle cx="17" cy="49" r="5"/>
    </g><path d="m29 42 8.4 8L54 32.5" stroke="var(--verified)" stroke-width="6.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  // A small layered network, with explicit signal nodes.
  Chiubay: `<g stroke="var(--synapse)" stroke-width="3.1" fill="none" stroke-linejoin="round">
      <path d="M13 21 32 10l19 11v22L32 54 13 43Zm0 0 38 22M13 43l38-22M32 10v44"/>
    </g><g fill="var(--neuron)"><circle cx="32" cy="10" r="5.2"/><circle cx="13" cy="21" r="5.2"/><circle cx="13" cy="43" r="5.2"/><circle cx="32" cy="54" r="5.2"/><circle cx="51" cy="21" r="5.2"/><circle cx="51" cy="43" r="5.2"/></g>
    <circle cx="32" cy="32" r="9.5" fill="var(--core)"/><circle cx="32" cy="32" r="4"/>`,
  ntars: `<text x="32" y="47" text-anchor="middle">玖</text>`,
  localization: `<path d="M11 45a23 22 0 1 1 13 8L9 57Z" fill="none" stroke="currentColor" stroke-width="4"/>
    <path d="M9 31h46M32 9c14 13 14 31 0 44-14-13-14-31 0-44Z" stroke="currentColor" fill="none" stroke-width="3.6"/>`
}

export function projectIcon(p: Project) {
  return `<span aria-hidden="true" class="project-icon pi-${p.name}"><svg viewBox="0 0 64 64" fill="currentColor" focusable="false">${artwork[p.name]}</svg></span>`
}
