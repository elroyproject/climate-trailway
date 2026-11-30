/* ==========================================================================
   THE ICON SET: every icon the Trail and the Cards page use, written once
   ==========================================================================
   Nine topic icons (one per exhibit) and the trail's signs and marks.
   addIcons() puts the set at the top of the page, hidden, so any part of
   the page can draw an icon with <use href="#i-food"/>. Each symbol is a
   24 x 24 line drawing in currentColor, so it takes the color of the text
   around it.
   ========================================================================== */

export const ICONS = `<svg class="icon-set" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="i-food" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 8c-2-1.6-6-1.4-7 2.2-1 3.6 1.4 9.8 4.6 9.8 1 0 1.6-.5 2.4-.5s1.4.5 2.4.5c3.2 0 5.6-6.2 4.6-9.8C18 6.6 14 6.4 12 8z"/>
  <path d="M12 8c0-2 .8-3.6 2.6-4.6"/>
</symbol>
<symbol id="i-water" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/>
  <path d="M9.2 14.5a2.8 2.8 0 0 0 2.3 2.7"/>
</symbol>
<symbol id="i-land" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M3 20h18"/>
  <path d="M12 20v-8"/>
  <path d="M12 12c0-3.3-2.7-6-6-6 0 3.3 2.7 6 6 6z"/>
  <path d="M12 14c0-3.3 2.7-6 6-6 0 3.3-2.7 6-6 6z"/>
</symbol>
<symbol id="i-air" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M3 8h9.5a2.5 2.5 0 1 0-2.5-2.5"/>
  <path d="M3 12h15a3 3 0 1 1-3 3"/>
  <path d="M3 16h6"/>
</symbol>
<symbol id="i-energy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M13.5 3 6 13.5h5.5L10.5 21 18 10.5h-5.5z"/>
</symbol>
<symbol id="i-transportation" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <rect x="5" y="3" width="14" height="14" rx="3"/>
  <path d="M5 10h14"/>
  <circle cx="9" cy="13.5" r=".6"/>
  <circle cx="15" cy="13.5" r=".6"/>
  <path d="M8 17v3M16 17v3"/>
</symbol>
<symbol id="i-goods" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 3 4 7v10l8 4 8-4V7z"/>
  <path d="M4 7l8 4 8-4"/>
  <path d="M12 11v10"/>
  <path d="M8 5l8 4"/>
</symbol>
<symbol id="i-health" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10z"/>
  <path d="M8 12h2l1-2 2 4 1-2h2"/>
</symbol>
<symbol id="i-housing" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M3.5 11 12 4l8.5 7"/>
  <path d="M6 9.5V20h12V9.5"/>
  <path d="M10 20v-5h4v5"/>
</symbol>
<symbol id="i-ext" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></symbol>
<symbol id="i-sign" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 6h11l3 3-3 3H5z"/><path d="M9 21h6"/></symbol>
<symbol id="i-trail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21c1.5-3 4-3.8 7-4.3s5-2 4-4.4-5-2.4-5-5 2.5-3.6 5.5-3.6" stroke-dasharray="3.4 2.6"/><path d="M18 2.5v7" stroke-width="2.2"/><path d="M18 2.8h4l-1.3 1.7 1.3 1.7h-4" stroke-width="2.2" fill="currentColor"/></symbol>
<!-- The Climate Pavilion: a wide roof on four posts, open on every side. -->
<symbol id="i-pavilion" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 10.5 12 4l10.5 6.5z"/><path d="M5.5 10.5V20M12 10.5V20M18.5 10.5V20"/><path d="M8 15.5h8"/></symbol>
<!-- The Visitor Center: a building with an "i" for information. -->
<symbol id="i-center" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 4l9 6.5"/><path d="M5 9v11.5h14V9"/><path d="M12 13.5v4.5"/><path d="M12 10.6v.1"/></symbol>
<symbol id="i-guide" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M14.5 6.5c-2.8.3-4.5 2.2-4.5 5.5 3.2-.2 4.8-2.2 4.5-5.5z"/><path d="M10 12l2.2-2.2"/></symbol>
<symbol id="i-board" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3.5" width="18" height="12" rx="1.5"/><path d="M6.5 15.5V21M17.5 15.5V21"/><path d="M6.5 6.5h4.5v5H6.5zM13.5 6.5h4M13.5 9h4M13.5 11.5h2.5"/></symbol>
<symbol id="i-tree" viewBox="-10 -16 20 22"><path d="M0-16 9 0H-9z" fill="#A9D18E" stroke="#6E9A45" stroke-width="1.2" stroke-linejoin="round"/><path d="M0-9 7 4H-7z" fill="#A9D18E" stroke="#6E9A45" stroke-width="1.2" stroke-linejoin="round"/><path d="M0 4v2.5" stroke="#6E9A45" stroke-width="2" stroke-linecap="round"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
<symbol id="i-ahead" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15"/><path d="M13 6l6 6-6 6"/></symbol>
</defs></svg>`;

export function addIcons() {
  if (!document.getElementById("i-food")) document.body.insertAdjacentHTML("afterbegin", ICONS);
}
