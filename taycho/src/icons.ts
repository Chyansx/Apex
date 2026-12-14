import { weekdays } from "./ui.ts"
export { projectIcon } from "./project-icons.ts"

// UI glyphs use a common 24-unit grid and rounded joins. No icon library.
const lines = {
  search: "M20.5 20.5l-5.2-5.2 M17 10.25a6.75 6.75 0 1 1-13.5 0 6.75 6.75 0 0 1 13.5 0",
  sliders: "M3 6.5h2 M11 6.5h10 M5 6.5a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M3 17.5h10 M19 17.5h2 M13 17.5a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  wifi: "M1.5 8q10.5-9.2 21 0 M5 12q7-6.6 14 0 M8.5 16q3.5-3.2 7 0 M11.8 19.4h.4",
  offline: "m3 3 18 18 M1.5 8q2-1.8 4.3-2.8 M10.6 3.6A16 16 0 0 1 22.5 8 M5 12q2-2 4.5-2.7 M16 10l3 2 M8.5 16q3.5-3.2 7 0 M11.8 19.4h.4",
  upRight: "M6 18 18 6 M7 6h11v11",
  right: "m9 5 7 7-7 7",
  next: "M4 12h15M13 5l7 7-7 7",
  back: "m15 5-7 7 7 7",
  down: "m5 9 7 7 7-7",
  left: "M20 12H4m7-7-7 7 7 7",
  focus: "M12 3a9 9 0 1 1-9 9 9 9 0 0 1 9-9 M12 7v5l3 2",
  pin: "M19 10q0 4.6-7 11-7-6.4-7-11a7 7 0 1 1 14 0 M14.2 10a2.2 2.2 0 1 1-4.4 0 2.2 2.2 0 0 1 4.4 0",
  star: "M12 2.6l2.9 6.15 6.7.9-4.9 4.7 1.2 6.7-5.9-3.2-5.9 3.2 1.2-6.7-4.9-4.7 6.7-.9Z",
  spark: "M10 3Q10 12 2 13q8 0 8 9 1-9 9-9-8-1-9-10Z M19 2v6m-3-3h6",
  folder: "M2 6q0-2 2-2h5l2.5 2.6H20q2 0 2 2V18q0 2-2 2H4q-2 0-2-2ZM2 10h20",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  list: "M3 5h1m4 0h13 M3 12h1m4 0h13 M3 19h1m4 0h13",
  person: "M16.3 7.5a4.3 4.3 0 1 1-8.6 0 4.3 4.3 0 0 1 8.6 0 M4 21q0-6 8-6t8 6Z",
  mail: "M2 7q0-2.5 2.5-2.5h15Q22 4.5 22 7v10q0 2.5-2.5 2.5h-15Q2 19.5 2 17Z M3 6l9 7 9-7",
  message: "M21 11.5a9 8.5 0 0 1-9 8.5q-2 0-4-.9L3 21l1.5-5A9 8.5 0 1 1 21 11.5ZM8 10h8M8 14h5",
  play: "M3 6q0-2 2-2h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2ZM10 8l6 4-6 4Z",
  bookmark: "M5 5q0-2 2-2h10q2 0 2 2v16l-7-4.3L5 21Z",
  book: "M4 19V5q0-2 2-2h14v18H6q-2 0-2-2t2-2h14M8 3v14",
  globe: "M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0 M3 12h18M12 2.5q8 9.5 0 19-8-9.5 0-19Z",
  copy: "M9 8h10q2 0 2 2v9q0 2-2 2H9q-2 0-2-2v-9q0-2 2-2ZM16 5q0-2-2-2H5Q3 3 3 5v9q0 2 2 2",
  check: "m4 12 5 5L20 6",
  close: "M5 5l14 14M19 5 5 19",
  minus: "M4 12h16",
  expand: "M4 10V4h6M14 4h6v6M4 14v6h6m4 0h6v-6",
  restore: "M9 3h12v12 M3 8h13v13H3z",
  windows: "M2 8h15v12H2z M7 8V4h15v12h-5",
  desktop: "M2 5q0-2 2-2h16q2 0 2 2v11q0 2-2 2H4q-2 0-2-2ZM8 21h8 M12 18v3",
  terminal: "m4 5 7 7-7 7M12 19h8",
  code: "m7 6-5 6 5 6 M17 6l5 6-5 6 M14 3l-4 18",
  git: "M6 9a3 3 0 1 1 0-6 3 3 0 0 1 0 6ZM18 9a3 3 0 1 1 0-6 3 3 0 0 1 0 6ZM12 22a3 3 0 1 1 0-6 3 3 0 0 1 0 6ZM6 9q0 4 6 4t6-4M12 13v3",
  layers: "M2 7.5 12 2l10 5.5L12 13ZM2 12l10 5.5L22 12M2 16.5 12 22l10-5.5",
  contrast: "M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 1 1 0-19ZM12 3v18M15 4v16M18 5.5v13M20.5 9v6",
  activity: "M2 12h5l3-8 4 16 3-8h5",
  calendar: "M3 7q0-2 2-2h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2ZM3 10h18M7 3v4m10-4v4",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2M12 21v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",
  moon: "M21 14.3A9.4 9.4 0 1 1 9.7 3a9.4 9.4 0 0 0 11.3 11.3Z",
  picture: "M3 6q0-2 2-2h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2ZM3 17l5-5 4 4 4-5 5 5 M9 8h.5",
  note: "M5 3h10l4 4v14H5ZM14 3v5h5M8.5 12H15m-6.5 4H13",
  info: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 11v5m0-9v.5",
  heart: "M12 21C5 16 2 13 2 8.5 2 2 10 2 12 7c2-5 10-5 10 1.5C22 13 19 16 12 21Z",
  keyboard: "M2 5h20v14H2ZM6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8",
  menu: "M3 6h18M3 12h18M3 18h18",
  refresh: "M20 10a8 8 0 1 0-1 6M20 4v6h-6",
  building: "M4 21h16M6 21V3h9v18m0-12h4v12M9 7h3M9 11h3M9 15h3",
  sort: "M5 6h15 M5 12h10 M5 18h5",
  folderOpen: "M3 18V5h6l3 3h8v3M3 20l3-9h16l-3 9Z",
  cloud: "M7 19a5 5 0 1 1 0-10 6 6 0 0 1 11 2 4 4 0 0 1 0 8Z"
}
export type Glyph = keyof typeof lines
export function icon(name: Glyph, size = 18, fill = false) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${lines[name]}"/></svg>`
}

export function wordmark() {
  return '<b class="wordmark">Taycho <em>OS</em></b>'
}
export function blueFolder() {
  return `<span class="blue-folder" aria-hidden="true"><i></i><i></i><i></i></span>`
}
export function paper() {
  return `<span class="paper" aria-hidden="true"><i></i><b>MD</b></span>`
}
export function appIcon(id: string) {
  let body: string
  switch (id) {
    case "projects": body = blueFolder(); break
    case "github": body = icon("git", 34); break
    case "about": body = '<i></i><i></i><i></i>'; break
    case "calendar": body = `<small data-weekday>周${weekdays[new Date().getDay()]}</small><b data-day>${new Date().getDate()}</b>`; break
    case "mail": body = '<i></i>'; break
    case "terminal": body = icon("terminal", 36); break
    case "settings": body = '<i><b></b></i>'; break
    case "launcher": body = "<i></i>".repeat(9); break
    case "wallpapers": body = "<i></i><i></i><i></i>"; break
    default: body = wordmark()
  }
  return `<span class="app-icon ic-${id}" aria-hidden="true">${body}</span>`
}
