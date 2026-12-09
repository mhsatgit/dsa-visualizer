const paths = {
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
  moon: '<path d="M20.7 15.1A9 9 0 0 1 8.9 3.3a9 9 0 1 0 11.8 11.8Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M19 5l-1.4 1.4M6.4 17.6 5 19"/>',
  layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
  filter:
    '<path d="M3 7h8m5 0h5M3 17h3m5 0h10"/><circle cx="13.5" cy="7" r="2.5"/><circle cx="8.5" cy="17" r="2.5"/>',
  grid: '<rect x="3" y="4" width="7" height="7" rx="1"/><rect x="14" y="4" width="7" height="7" rx="1"/><rect x="3" y="15" width="7" height="6" rx="1"/><rect x="14" y="15" width="7" height="6" rx="1"/>',
  graph:
    '<circle cx="5" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8 11 7-4m-7 6 7 4"/>',
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-3 16"/>',
  test: '<path d="M9 3h6m-5 0v6l-6 10a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2L14 9V3M8 15h8"/>',
  save: '<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z"/>',
  play: '<path d="m7 4 13 8-13 8z"/>',
  pause: '<path d="M7 5h3v14H7zM14 5h3v14h-3z"/>',
  prev: '<path d="m15 6-6 6 6 6"/>',
  next: '<path d="m9 6 6 6-6 6"/>',
  reset: '<path d="M4 11a8 8 0 1 1 2 7M4 5v6h6"/>',
  activity: '<path d="M2 12h5l3-8 4 16 3-8h5"/>',
  bulb: '<path d="M8 15a7 7 0 1 1 8 0l-1 3H9zM10 21h4"/>',
  layers: '<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  terminal: '<path d="m5 6 6 6-6 6m7 0h7"/>',
  file: '<path d="M5 3h9l5 5v13H5zM14 3v6h5"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h1m-1 6h1m-1 6h1"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'
};
export function icon(name) {
  return (
    '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' +
    (paths[name] || paths.grid) +
    '</svg>'
  );
}
