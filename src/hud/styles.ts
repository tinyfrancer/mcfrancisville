import { THEME as T } from '../ui/theme';
import { CARD_ICON } from './itemCard';
import { FIRST_DAY_CSS } from './firstDayStyles';
import { PROJECT_CSS } from './projectStyles';
import { PET_CSS } from './petStyles';
import { TODAY_CSS } from './todayStyles';
import { FAIR_CSS } from './fairStyles';
import { CLOUD_CSS } from './cloudStyles';
import { CAMERA_CSS } from './cameraStyles';
import { COUNTRY, cut, GRAINED, HOLE, laid, NIGHT, PAPER_CSS } from './paperStyles';

const CSS = `
${PAPER_CSS}
.hud {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  grid-template-columns: minmax(0, 1fr);
  pointer-events: none;
  font-family: ${T.font};
  font-weight: 600;
  color: ${T.text};
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  -webkit-user-select: none;
  user-select: none;
}
.hud button, .hud textarea, .hud input, .hud canvas, .hud .hud-sheet, .hud .hud-backdrop, .hud .hud-card {
  pointer-events: auto;
}
.hud button {
  min-width: ${T.touchMin}px;
  min-height: ${T.touchMin}px;
  padding: 0 16px;
  border: 2px solid transparent;
  border-radius: ${cut(T.radius)};
  background: ${T.button};
  color: ${T.buttonText};
  font: 600 19px/1.2 ${T.display};
  box-shadow: ${laid(2)};
}
/* What she's writing in is ringed as what she's chosen is. */
.hud input:focus, .hud textarea:focus { outline: 3px solid ${T.accentButton}; outline-offset: 0; }
/* What's said about a thing is reading, not a sign: the page's own hand, even on a button. */
.hud small { font-family: ${T.font}; font-weight: 600; letter-spacing: 0; line-height: 1.3; }
.hud button:active { transform: translateY(2px); box-shadow: ${laid(0)}; }
.hud button:disabled { opacity: 0.5; }
.hud-bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding-left: calc(env(safe-area-inset-left) + 10px);
  padding-right: calc(env(safe-area-inset-right) + 10px);
  pointer-events: auto;
}
.hud-top {
  gap: 6px;
  padding-top: calc(env(safe-area-inset-top) + 6px);
  padding-bottom: 4px;
}
.hud-bottom {
  padding-top: 6px;
  padding-bottom: calc(env(safe-area-inset-bottom) + 6px);
}
.hud-view { position: relative; min-height: 0; overflow: hidden; }
.hud-trim { flex: 1; min-width: 0; overflow: hidden; text-align: right; font-size: 18px; line-height: 1; opacity: 0.9; }
.hud .hud-settings { flex: none; }
/* Upright on a phone the trim has no room left beside the neighbours' button (0.2's U3), so its gap goes too. */
@media (max-width: 420px) {
  .hud-top .hud-trim { display: none; }
  /* With a meal's chip up (0.3's A4), what's on and the window's mark wait (V1's L5), so the date stays. */
  .hud-top:has(.hud-meals:not([hidden])) :is(.hud-today-on, .hud-today-left, .hud-today-window) { display: none; }
  /* And a two-figure date ("Oct 10") still fits whole beside the chip, in any phone's font. */
  .hud-top:has(.hud-meals:not([hidden])) .hud-today { padding: 0 6px !important; }
}
.hud-menu { flex: 1 1 auto; display: flex; justify-content: center; align-items: center; gap: 10px; }
.hud-menu-more { display: contents; }
.hud .hud-more { display: none; }
/* Outdoors, upright: the quick bar takes the row, the bag and "more" sit at its end. */
.hud-bottom[data-compact] .hud-menu { flex: none; gap: 8px; }
.hud-bottom[data-compact] .hud-more { display: inline-block; }
.hud-bottom[data-compact] .hud-menu-more { display: none; }
.hud-bottom[data-compact][data-open] .hud-menu-more {
  display: flex;
  flex-direction: column;
  gap: 10px;
  position: absolute;
  right: calc(env(safe-area-inset-right) + 6px);
  bottom: calc(100% + 8px);
  padding: 8px;
  background: ${T.bar};
  border-radius: ${cut(T.radius * 2)};
  box-shadow: 0 4px 12px ${T.dim};
}
.hud-bottom[data-open] .hud-more { background: ${T.glow}; }
/* Its dots are a cream mark, so they go dark with the light behind them. */
.hud-bottom[data-open] .hud-more .hud-glyph { filter: brightness(0.2); }
.hud-round {
  width: ${T.touchMin}px;
  height: ${T.touchMin}px;
  padding: 0 !important;
  border-radius: 50% !important;
  font-size: 22px !important;
}
.hud-backdrop {
  position: absolute;
  inset: 0;
  background: ${T.dim};
}
.hud-sheet {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  max-height: 85%;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  background:
    ${GRAINED},
    radial-gradient(90% 90px at 50% 0, rgba(255, 207, 110, 0.13), transparent),
    linear-gradient(${T.card}, ${T.panel} 120px);
  -webkit-user-select: text;
  user-select: text;
}
.hud-sheet-head, .hud-sheet-body, .hud-sheet-foot {
  padding-left: calc(env(safe-area-inset-left) + 18px);
  padding-right: calc(env(safe-area-inset-right) + 18px);
}
.hud-sheet { font-size: 17px; }
.hud-sheet-head { flex: none; padding-top: 14px; padding-bottom: 4px; }
/* 0.2's U2: a picture beside the title, and a line under it. */
.hud-sheet-title { display: flex; align-items: center; gap: 14px; margin-bottom: 10px; }
.hud-sheet-named { flex: 1; min-width: 0; }
.hud-sheet-picture {
  flex: none;
  width: ${T.picture}px;
  height: ${T.picture}px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: radial-gradient(circle at 50% 40%, ${T.stageLit}, ${T.stage} 70%);
  border-radius: ${T.picture / 2}px ${T.picture / 2}px 10px 12px;
  box-shadow: ${HOLE};
}
.hud-sheet-picture canvas { flex: none; }
/* An icon hangs in the arch with a margin round it; a portrait fills it. */
.hud-sheet-picture canvas:not(.hud-portrait) { scale: 0.8; }
/* With the lantern lit behind it, since half of what's in town is plum too. */
.hud-sheet-picture:has(canvas:not(.hud-portrait)) {
  background: radial-gradient(circle at 50% 45%, ${T.glowLit}, ${T.glow} 78%);
}
.hud-sheet-picture .hud-portrait { border: none; border-radius: 0; background: none; }
/* Its sections, a tab each: a row of folder tabs on the body's edge, the one shown lit. */
.hud-sheet-tabs {
  display: flex;
  gap: 6px;
  overflow-x: auto;
  margin: 2px 0 6px;
  padding-top: 4px;
  border-bottom: 3px solid ${T.glow};
  scrollbar-width: none;
}
.hud-sheet-tabs::-webkit-scrollbar { display: none; }
.hud .hud-sheet-tab {
  flex: none;
  padding: 0 12px;
  border: none;
  border-radius: 13px 10px 0 0 / 11px 14px 0 0;
  background: ${T.field};
  color: ${T.muted};
  box-shadow: inset 0 -4px 4px -3px ${T.fieldShade};
}
.hud .hud-sheet-tab[aria-selected='true'] {
  background: ${T.glow};
  box-shadow: inset 0 1.5px 0 rgba(255, 255, 255, 0.7);
}
.hud-sheet-tab:active { transform: none !important; }
.hud-sheet-panel[hidden] { display: none; }
.hud-sheet-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 4px;
}
.hud-sheet-foot {
  flex: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
  padding-top: 10px;
  padding-bottom: calc(env(safe-area-inset-bottom) + 14px);
  border-top: 2px dashed ${T.panelEdge};
}
.hud-sheet-actions { display: flex; flex-wrap: wrap; gap: 10px; flex: 1; }
.hud-sheet-actions:empty { display: none; }
.hud-sheet-head .hud-sheet-line { margin: 4px 0 0; }
.hud-sheet-line[hidden] { display: none; }
.hud-sheet h2 { margin: 0; font: 700 29px/1.15 ${T.display}; }
.hud-sheet h3 { margin: 18px 0 6px; font: 700 21px/1.25 ${T.display}; color: ${T.accent}; }
.hud-sheet p { margin: 0 0 10px; font-size: 16px; line-height: 1.4; color: ${T.muted}; }
.hud-sheet textarea {
  width: 100%;
  box-sizing: border-box;
  min-height: 72px;
  padding: 10px;
  border: none;
  border-radius: ${T.radius}px;
  background: ${T.field};
  box-shadow: ${HOLE};
  color: ${T.text};
  font: 13px ${T.mono};
  word-break: break-all;
  resize: none;
}
.hud-row { display: flex; gap: 10px; margin-top: 10px; flex-wrap: wrap; }
.hud-message { min-height: 1.4em; margin-top: 8px !important; color: ${T.accent} !important; }
.hud-card {
  position: absolute;
  left: calc(env(safe-area-inset-left) + 12px);
  right: calc(env(safe-area-inset-right) + 12px);
  bottom: calc(env(safe-area-inset-bottom) + 12px);
  padding: 14px 16px;
  background: ${GRAINED}, ${T.panel};
  border-radius: ${cut(T.radius * 1.3)};
  box-shadow: ${laid(3)};
  font-size: 15px;
  line-height: 1.4;
}
.hud-card p { margin: 0 0 10px; }
.hud-sheet section h3 { margin-top: 14px; }
.hud-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  margin: 4px 0 6px;
}
/* Her, before the evening, in an arch cut from the page. */
.hud-doll {
  width: ${32 * T.dollScale}px;
  /* Her height follows her picture's, which a tall hat makes taller. */
  height: auto;
  background: radial-gradient(circle at 50% 38%, ${T.stageLit}, ${T.stage} 68%);
  border-radius: 64px 60px 14px 12px;
  box-shadow: ${HOLE};
  padding: 14px ${T.dollScale * 5}px 8px;
}
.hud-turn { font-size: 15px !important; min-height: 36px !important; }
.hud-choices { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0; }
.hud-chip[aria-pressed='true'] {
  background: ${T.glow};
}
.hud-swatch {
  width: ${T.touchMin}px;
  padding: 0 !important;
  border-radius: 50% !important;
  border: 3px solid ${T.panelEdge} !important;
}
.hud-swatch[aria-pressed='true'] {
  border-color: ${T.panel} !important;
  box-shadow: 0 0 0 3px ${T.glow}, 0 3px 6px ${T.shadow};
}
.hud-tabs { flex-wrap: nowrap; overflow-x: auto; margin: 4px -4px 4px; padding: 0 4px 4px; }
.hud-tabs .hud-chip { flex: none; }
.hud-tab-body { min-height: 120px; }
.hud-name {
  width: 100%;
  box-sizing: border-box;
  min-height: ${T.touchMin}px;
  padding: 8px 12px;
  border: none;
  border-radius: ${T.radius}px;
  background: ${T.field};
  box-shadow: ${HOLE};
  color: ${T.text};
  /* 16px or larger, or iOS zooms the page in when the field is focused. */
  font: 600 18px ${T.font};
}
.hud .hud-primary {
  background: ${T.accentButton};
  box-shadow: inset 0 1.5px 0 rgba(255, 255, 255, 0.55), 0 3px 0 ${T.accentShade}, 0 5px 8px ${T.shadow};
}
.hud .hud-primary:active { box-shadow: inset 0 1.5px 0 rgba(255, 255, 255, 0.55), 0 1px 0 ${T.accentShade}; }
/* Not yet: a plain tag, dimmed, since dark words on a dimmed pumpkin can't be read. */
.hud .hud-primary:disabled {
  background: ${T.button};
  color: ${T.onDark};
  opacity: 0.6;
  box-shadow: ${laid(1)};
}
.hud ::placeholder { color: ${T.muted}; opacity: 0.8; }
.hud-round[data-new]::after {
  content: '';
  position: absolute;
  top: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${T.accentButton};
  border: 2px solid ${T.barShade};
}
.hud-round { position: relative; }
.hud-bag {
  display: grid;
  /* Never narrower than a touch target, and never wider than the sheet, even on an SE. */
  grid-template-columns: repeat(5, minmax(${T.touchMin}px, ${T.touchMin + 12}px));
  gap: 8px;
  justify-content: center;
  margin: 8px 0 4px;
}
.hud-slot {
  position: relative;
  width: 100%;
  min-width: 0 !important;
  aspect-ratio: 1;
  padding: 0 !important;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 46%, ${T.nookLit}, ${T.nook} 72%) !important;
  border-radius: ${cut(T.radius)};
  box-shadow: ${HOLE} !important;
  box-sizing: border-box;
}
.hud-slot-empty { opacity: 0.55; }
/* A squishy or doll she hasn't had yet: its shadow (0.2's F2). */
.hud-unhad .hud-icon { filter: brightness(0); opacity: 0.6; }
.hud-slot[aria-pressed='true'] {
  background: radial-gradient(circle at 50% 46%, ${T.glowLit}, ${T.nookLit} 78%) !important;
  border-color: ${T.glow} !important;
}
/* Sized by \`fitIcon\` to its box. */
.hud-icon {
  flex: none;
  pointer-events: none;
}
.hud-icon-box {
  flex: none;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  /* A little light behind it: half of what's in town is as dark as the page. */
  background: radial-gradient(circle at 50% 55%, ${T.nookLit}99, transparent 68%);
}
.hud-new {
  display: inline-block;
  padding: 0 5px;
  border-radius: 7px 5px 8px 6px;
  background: ${T.accentButton};
  color: ${T.onGlow};
  font: 600 13px ${T.display};
  line-height: 16px;
  vertical-align: middle;
}
.hud-slot .hud-new { position: absolute; top: -6px; left: -4px; }
.hud-tag { background: ${T.stage}; color: ${T.onDark}; }
.hud-collection-tools { margin: 0 0 4px; }
.hud-find { display: flex; gap: 8px; align-items: center; margin: 4px 0; }
.hud-collection-tools[hidden], .hud-find[hidden], .hud-filters[hidden], .hud-sort[hidden] { display: none; }
.hud-search {
  flex: 1;
  min-width: 0;
  min-height: ${T.touchMin}px;
  box-sizing: border-box;
  padding: 6px 12px;
  border: none;
  border-radius: ${T.touchMin / 2}px;
  background: ${T.field};
  box-shadow: ${HOLE};
  color: ${T.text};
  /* 16px or larger, or iOS zooms the page in when the field is focused. */
  font: 600 16px ${T.font};
  -webkit-appearance: none;
  appearance: none;
}
.hud .hud-sort { flex: none; font-size: 16px; padding: 0 12px; }
.hud-filters { margin: 4px -4px 2px; }
.hud-filters .hud-chip { font-size: 16px; }
.hud-filters .hud-chip[hidden] { display: none; }
.hud-collection > .hud-empty { grid-column: 1 / -1; margin: 12px 0; text-align: center; }
.hud-detail { flex: 1; min-width: 0; }
.hud-detail h3 { margin: 0 0 4px !important; }
.hud-detail p { margin: 0 0 4px !important; font-size: 15px !important; }
.hud-detail .hud-eat { margin-top: 4px; }
.hud-item-card {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: 12px;
  align-items: center;
}
/* 0.2's U2: its picture big, its name and what it is beside it. */
.hud-item-card .hud-icon-box {
  width: ${CARD_ICON}px;
  height: ${CARD_ICON}px;
  align-items: center;
  box-sizing: content-box;
  padding: 4px;
  background: radial-gradient(circle at 50% 46%, ${T.nookLit}, ${T.nook} 72%);
  border-radius: ${cut(T.radius)};
  box-shadow: ${HOLE};
}
.hud-item-card .hud-icon-box[hidden] { display: none; }
.hud-item-card .hud-icon-box[hidden] + .hud-item-text { grid-column: 1 / -1; }
.hud-item-text { min-width: 0; }
.hud-item-text h3 { margin: 0 0 2px !important; }
.hud-item-text p { margin: 0 !important; }
.hud-item-text .hud-eats { margin-top: 2px !important; font-weight: 800; color: ${T.accent}; }
.hud-ware .hud-eats { font-weight: 800; color: ${T.accent}; }
.hud-item-text .hud-eats[hidden] { display: none; }
.hud-item-card .hud-row { grid-column: 1 / -1; margin-top: 8px; gap: 8px; }
.hud-item-card .hud-row[hidden] { display: none; }
.hud-how-many { display: flex; align-items: center; gap: 4px; }
/* First in its row, so the button it prices can grow and wrap without moving it off her thumb. */
.hud-row > .hud-how-many { order: -1; }
.hud-how-many .hud-chip { width: ${T.touchMin}px; padding: 0; font-size: 20px; }
.hud-how-many-n { min-width: 2.4em; text-align: center; font: 600 21px ${T.display}; color: ${T.text}; }
.hud-colours { display: flex; flex-direction: column; flex: 1; min-width: 0; }
.hud-colours small { color: ${T.accent}; font: 700 19px/1.25 ${T.display}; }
.hud-colours p { margin: 2px 0 0 !important; font-size: 15px !important; }
.hud-colours .hud-choices { margin: 4px 0 0; }
.hud-badge { position: absolute; top: 1px; right: 1px; line-height: 0; pointer-events: none; }
.hud-count {
  position: absolute;
  right: 3px;
  bottom: 1px;
  font: 600 16px ${T.display};
  color: ${T.onDark};
  text-shadow: 0 1px 1px ${T.dark}, 0 0 2px ${T.dark}, 0 0 3px ${T.dark}, 0 0 4px ${T.dark};
}
.hud-seeds { display: flex; flex-direction: column; gap: 8px; margin: 8px 0 4px; }
.hud-seed {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 6px 12px !important;
  text-align: left;
}
.hud-seed-text { display: flex; flex-direction: column; gap: 2px; }
.hud-seed small { font-weight: 600; font-size: 14px; color: ${T.muted}; }
.hud-seed-count { font-weight: 600; color: ${T.muted}; }
.hud-today {
  /* With the neighbours' button beside it (0.2's U3), it gives way first on a narrow phone in a festival. */
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding: 0 9px !important;
  border-radius: ${T.touchMin / 2}px !important;
  font-size: 17px !important;
}
.hud-today-on { font-size: 16px; }
/* A bat is as dark as the page, so what's on the calendar is lit from behind. */
:is(.hud-today-on, .hud-cal-icon, .hud-cal-key) .hud-glyph, .hud-cal-mark {
  filter: drop-shadow(0 0 1px ${T.glow}) drop-shadow(0 0 2px ${T.glow});
}
.hud-today-left { font-size: 15px; color: ${T.accent}; }
/*
 * What her meals are doing (0.3's A4): a dish's picture a chip, and under the last "till evening",
 * small, so a chip is hardly wider than a thumb and the day beside it keeps its date.
 */
.hud-meals { flex: none; display: flex; align-items: center; gap: 4px; }
.hud-meals[hidden] { display: none; }
.hud .hud-meal {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: ${T.touchMin}px;
  padding: 0 4px !important;
}
.hud-meal canvas { display: block; }
.hud-meal-till {
  margin-top: -3px;
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
}
.hud-notice,
.hud-notice-wanted {
  margin: 0 0 12px;
  padding: 10px;
  background: ${T.card};
  border-radius: ${cut(T.radius)};
  box-shadow: ${laid(1)};
}
.hud-notice-done { opacity: 0.75; }
.hud-notice-top { display: flex; gap: 10px; align-items: flex-start; }
.hud-notice-top p { margin: 0; display: flex; flex-direction: column; gap: 4px; }
.hud-notice-top small { color: ${T.muted}; }
.hud-notice-top .hud-notice-for { color: ${T.accent}; font-weight: 800; }
.hud-notice-face { width: 48px; height: 48px; }
.hud-notice-wanted p { margin: 0; display: flex; flex-direction: column; gap: 4px; }
.hud-notice-wanted .hud-notice-for { color: ${T.accent}; font-weight: 800; }
.hud-notice-foot { display: flex; align-items: center; gap: 8px; margin-top: 8px; }
.hud-notice-foot small { flex: 1; color: ${T.muted}; }
.hud-notice-icon {
  width: 32px;
  height: 32px;
  background: radial-gradient(circle, ${T.nookLit}99, transparent 70%);
}
.hud-cal-today p, .hud-cal-soon p { margin: 6px 0; }
.hud-cal-quiet { color: ${T.muted}; }
.hud-cal-event { display: flex; gap: 10px; align-items: flex-start; margin: 8px 0; }
.hud-cal-event > span:last-child { display: flex; flex-direction: column; gap: 2px; }
.hud-cal-event small { color: ${T.muted}; font-size: 14px; }
.hud-cal-icon { font-size: 24px; line-height: 1; }
.hud-cal-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.hud-cal-title { margin: 0; }
.hud-cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  margin: 8px 0;
}
.hud-cal-weekday { text-align: center; font-size: 12px; color: ${T.muted}; }
.hud .hud-cal-day {
  min-width: 0;
  min-height: ${T.touchMin}px;
  padding: 2px !important;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  font-size: 17px;
  line-height: 1.05;
  border-radius: 8px 6px 9px 7px;
  box-shadow: none;
  background: ${T.card};
}
.hud .hud-cal-day.hud-cal-now { background: ${T.glow}; }
.hud .hud-cal-day.hud-cal-picked { border-color: ${T.accentButton}; }
.hud .hud-cal-day { position: relative; }
/* The number and its mark sit clear of the band below them. */
.hud .hud-cal-day.hud-cal-span { min-height: 48px; padding-bottom: 8px !important; }
/* A festival is one band along the foot of its days, carried across the gaps between them. */
.hud .hud-cal-day.hud-cal-span::after {
  content: '';
  position: absolute;
  left: -4px;
  right: -4px;
  bottom: 2px;
  height: 5px;
  background: ${T.festival};
  pointer-events: none;
}
.hud .hud-cal-day.hud-cal-span-start::after { left: 4px; border-radius: 3px 0 0 3px; }
.hud .hud-cal-day.hud-cal-span-end::after { right: 4px; border-radius: 0 3px 3px 0; }
.hud .hud-cal-day.hud-cal-span-start.hud-cal-span-end::after { border-radius: 3px; }
.hud-cal-keys p { margin: 4px 0; }
.hud-cal-key { display: flex; align-items: center; gap: 8px; font-size: 15px; }
.hud-cal-swatch {
  flex: none;
  width: 28px;
  height: 5px;
  border-radius: 3px;
  background: ${T.festival};
}
.hud-cal-mark { display: block; margin: 1px auto 0; }
.hud-cal-countdown { color: ${T.accent}; font-weight: 800; }
.hud-cal-detail h4 { margin: 8px 0 4px; }
.hud-candy {
  flex: none;
  min-height: ${T.touchMin}px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  padding: 0 10px 0 8px;
  border-radius: ${T.touchMin / 2}px;
  font: 600 19px ${T.display};
  color: ${T.onDark};
}
.hud-shop-head { padding: 2px 0; }
.hud-shop-head[hidden] { display: none; }
.hud-sheet .hud-purse { margin: 0; font: 600 22px ${T.display}; color: ${T.accent}; }
.hud-shop-head .hud-message { margin-top: 2px !important; }
.hud-wares { display: flex; flex-direction: column; gap: 8px; margin: 6px 0 4px; }
.hud-ware {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 8px 6px 10px;
  background: ${T.card};
  border-radius: ${cut(T.radius)};
  box-shadow: ${laid(1)};
}
.hud-ware-text { display: flex; flex-direction: column; gap: 2px; flex: 1; min-width: 0; }
.hud-ware small { font-size: 15px; line-height: 1.35; color: ${T.muted}; }
.hud-price { flex: none; white-space: nowrap; padding: 0 12px !important; }
.hud-was { opacity: 0.6; font-size: 0.8em; }
/* The fairground's stalls and fortune table (0.2's M2). */
.hud-fair-targets { display: flex; justify-content: center; gap: 8px; margin: 10px 0 4px; flex-wrap: wrap; }
.hud-fair-target {
  min-width: 52px;
  min-height: 60px;
  font-size: 28px;
}
.hud-fair-glint {
  background: ${T.glow} !important;
  box-shadow: 0 0 0 2px ${T.accentButton}, 0 0 14px ${T.glow} !important;
}
.hud-fair-tally { text-align: center; font-size: 20px; letter-spacing: 4px; margin: 6px 0; }
.hud-fair-go { display: block; margin: 10px auto 4px; }
.hud-fortune { font-size: 19px; line-height: 1.45; font-style: italic; margin: 8px 0 12px; }
/* The neighbours sheet (0.2's U3). */
.hud-neighbour-list { display: flex; flex-direction: column; gap: 8px; }
.hud-neighbour { min-height: 76px; }
.hud-neighbour .hud-hearts { margin: 0; font-size: 15px; letter-spacing: 1px; }
.hud-sheet .hud-fact { margin: 6px 0; line-height: 1.4; }
.hud-loves { display: grid; grid-template-columns: repeat(auto-fill, minmax(84px, 1fr)); gap: 8px; }
.hud-love {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 6px 4px;
  text-align: center;
  background: ${T.card};
  border-radius: ${cut(T.radius)};
  box-shadow: ${laid(1)};
}
.hud-love small { font-size: 14px; line-height: 1.25; }
.hud-band { flex: none; font: 600 18px ${T.display}; color: ${T.accent}; white-space: nowrap; }
.hud-ware[data-sent] { background: ${T.glow}; }
/* What's laid straight on the town is as dark as its night, so each has a rim to be seen by. */
.hud-card, .hud-toast, .hud-quick-say, .hud-decor-bar p { outline: 1.5px solid ${T.panelEdge}; }
/* At the top of the world, under the bar. */
.hud-toast {
  position: absolute;
  top: 10px;
  left: 50%;
  /* Its own width up to the max, not the half of the room that \`left: 50%\` leaves it. */
  width: max-content;
  max-width: min(340px, calc(100% - 32px));
  box-sizing: border-box;
  padding: 10px 16px;
  background: ${GRAINED}, ${T.panel};
  border-radius: ${cut(T.radius * 1.2)};
  box-shadow: ${laid(2)};
  font-size: 15px;
  line-height: 1.35;
  text-align: center;
  opacity: 0;
  transform: translate(-50%, -6px);
  transition: opacity 0.25s, transform 0.25s;
}
.hud-surface { width: 60px; height: 60px; }
.hud-needs { display: flex; flex-wrap: wrap; gap: 2px 8px; margin-top: 2px; }
.hud-need { display: inline-flex; align-items: center; gap: 2px; font-size: 14px; color: ${T.text}; }
.hud-need[data-short] { color: ${T.muted}; }
.hud-need-icon { width: 32px; height: 32px; }
.hud-decor-bar { position: relative; flex: 1 1 auto; min-width: 0; pointer-events: auto; }
.hud-menu[hidden] { display: none; }
.hud-decor-bar[hidden] { display: none; }
.hud-quick {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  pointer-events: none;
}
.hud-quick[hidden] { display: none; }
.hud-quick-slots {
  display: flex;
  gap: 6px;
  max-width: 100%;
  box-sizing: border-box;
  overflow-x: auto;
  scrollbar-width: none;
  pointer-events: auto;
}
.hud-quick-slots::-webkit-scrollbar { display: none; }
/* An end with more beyond it fades rather than cuts a slot off at the bag (1.0.1). */
.hud-quick-slots[data-more='end'] {
  -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 36px), transparent);
  mask-image: linear-gradient(to right, #000 calc(100% - 36px), transparent);
}
.hud-quick-slots[data-more='start'] {
  -webkit-mask-image: linear-gradient(to left, #000 calc(100% - 36px), transparent);
  mask-image: linear-gradient(to left, #000 calc(100% - 36px), transparent);
}
.hud-quick-slots[data-more='both'] {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 36px, #000 calc(100% - 36px), transparent);
  mask-image: linear-gradient(to right, transparent, #000 36px, #000 calc(100% - 36px), transparent);
}
.hud .hud-quick-slot {
  position: relative;
  flex: none;
  width: ${T.touchMin + 4}px;
  height: ${T.touchMin + 4}px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.hud .hud-quick-slot[aria-pressed='true'] {
  background: ${T.glow};
  box-shadow: inset 0 0 0 2px ${T.accentButton}, 0 0 12px ${T.glow};
}
.hud-quick-say {
  /* Over the world just above the bar, so saying it never moves the bar. */
  position: absolute;
  bottom: calc(100% + 12px);
  /* Centred over the bar it belongs to, and never wider, so it never runs off the screen. */
  left: 0;
  right: 0;
  width: max-content;
  margin: 0 auto;
  padding: 6px 12px;
  max-width: min(300px, 100%);
  box-sizing: border-box;
  background: ${GRAINED}, ${T.panel};
  border-radius: ${cut(T.radius)};
  box-shadow: ${laid(2)};
  font-size: 15px;
  line-height: 1.3;
  text-align: center;
  opacity: 0;
  transition: opacity 0.25s;
}
.hud-quick-said { opacity: 1; }

.hud-bed {
  left: 0;
  top: 0;
  right: auto;
  bottom: auto;
  width: min(280px, calc(100% - 16px));
  box-sizing: border-box;
  padding: 8px 10px 10px 12px;
  font-size: 15px;
  line-height: 1.35;
}
.hud-bed[hidden] { display: none; }
.hud-bed-head { display: flex; align-items: center; gap: 8px; }
.hud-bed-head strong { flex: 1; font: 600 20px ${T.display}; }
.hud-bed-head .hud-icon { width: 32px; height: 32px; }
.hud-bed-head .hud-bed-picture { align-self: flex-end; }
.hud .hud-bed-close {
  min-width: ${T.touchMin}px;
  min-height: ${T.touchMin}px;
  padding: 0;
  margin: -8px -8px -6px 0;
  border: none;
  background: transparent;
  box-shadow: none;
}
.hud-bed p { margin: 4px 0 0; }
.hud-bed .hud-row { margin-top: 8px; gap: 8px; }
.hud-bed .hud-row button { flex: 1 1 auto; padding: 0 12px; font-size: 18px; }

/* What a tap will do, over the world just above the bar, like the quick bar's line. */
.hud-decor-bar p {
  position: absolute;
  bottom: calc(100% + 12px);
  left: 50%;
  transform: translateX(-50%);
  width: max-content;
  max-width: 300px;
  margin: 0;
  padding: 6px 12px;
  background: ${GRAINED}, ${T.panel};
  border-radius: ${cut(T.radius)};
  box-shadow: ${laid(2)};
  font-size: 15px;
  line-height: 1.3;
  text-align: center;
}
.hud-decor-bar .hud-row { justify-content: center; flex-wrap: nowrap; gap: 8px; margin-top: 0; }
.hud-decor-bar .hud-row button { padding: 0 12px; font-size: 18px; white-space: nowrap; }
.hud-round[hidden] { display: none; }
/* Shown, it takes a tap (to send it off) rather than letting it through to the world. */
.hud-toast-shown { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; cursor: pointer; }
/* Clear of the line the quick bar says over itself. */
.hud-toast-low { top: auto; bottom: 64px; }
.hud-view .hud-install { bottom: 12px; }
.hud-toast-special { background: ${T.glow}; }
/* A square of them, before the evening. */
.hud-portrait {
  flex: none;
  width: 64px;
  height: 64px;
  background: radial-gradient(circle at 50% 40%, ${T.stageLit}, ${T.stage} 72%);
  border-radius: 32px 30px 12px 10px;
  box-shadow: ${HOLE};
}
.hud-sheet .hud-hearts { margin: 4px 0 8px; font-size: 18px; letter-spacing: 2px; color: ${T.accent}; }
.hud-sheet .hud-gift { margin: 8px 2px 0; font-size: 15px; color: ${T.accent}; }
.hud-sheet .hud-nudge { margin: 10px 2px 0; font-size: 15px; color: ${T.muted}; }
.hud-sheet .hud-backed-up, .hud-sheet .hud-trouble { font-size: 15px; color: ${T.muted}; }
${FIRST_DAY_CSS}
${PROJECT_CSS}
${PET_CSS}
${TODAY_CSS}
${FAIR_CSS}
${CLOUD_CSS}
${CAMERA_CSS}
/* The red Tesla's road: it drives across once, left to right, and parks just out of view. */
.hud-road { container-type: inline-size; position: relative; height: 40px; overflow: hidden; margin-bottom: 6px; }
.hud-red-one {
  position: absolute;
  bottom: 2px;
  left: 0;
  width: 96px;
  height: 36px;
  animation: hud-drive 2.6s linear 0.3s both;
}
@keyframes hud-drive { from { transform: translateX(-110px); } to { transform: translateX(calc(100cqw + 10px)); } }
.hud-sheet .hud-speech {
  padding: 12px 14px;
  background: ${T.card};
  border-radius: 6px 20px 18px 16px / 5px 18px 20px 15px;
  box-shadow: ${laid(2)};
  font-size: 17px;
  color: ${T.text};
}
/* Her voice (V1's P2): what she can say back, a speech bubble of her own. */
.hud-talk-sheet .hud-reply {
  padding: 6px 14px;
  border-radius: 18px 16px 4px 17px;
  text-align: left;
}
.hud-bag[hidden] { display: none; }
.hud-clue {
  box-sizing: border-box;
  background: ${T.card};
  border-radius: ${cut(T.radius)};
  box-shadow: ${laid(1)};
  color: ${T.text};
}
.hud-clue small { line-height: 1.35; }
.hud-present { display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center; }
.hud-present p { margin: 0; }
.hud-present .hud-letter { align-self: stretch; text-align: left; }
.hud-present-picture {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 112px;
  min-height: 112px;
  padding: 8px;
  background: ${T.card};
  border-radius: ${cut(T.radius)};
  box-shadow: ${laid(1)};
}
.hud-letter {
  padding: 14px 16px;
  margin-bottom: 8px;
  /* Ruled notepaper, a line of writing to each rule. */
  background:
    repeating-linear-gradient(transparent 0 23px, ${T.letterRule} 23px 24px) 0 14px,
    ${T.letter};
  border-radius: 3px 5px 4px 6px;
  box-shadow: ${laid(2)};
  white-space: pre-line;
  font-size: 16px;
  line-height: 24px;
  color: ${T.text};
}
.hud-notes {
  font-family: 'American Typewriter', 'Courier New', ui-monospace, monospace;
  font-size: 15px;
  line-height: 1.35;
}
.hud-notes p { margin: 0 0 10px; }
.hud-notes-lines { margin: 0 0 12px; padding-left: 18px; }
.hud-notes-lines li {
  margin-bottom: 8px;
  animation: hud-typed 360ms ease-out both;
  animation-delay: calc(var(--i) * 260ms + 120ms);
}
@keyframes hud-typed { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .hud-notes-lines li { animation: none; }
}
.hud-notes-signed { color: ${T.accent}; }
.hud-notes-ps { font-size: 14px; color: ${T.muted}; }
.hud-notes-handed {
  margin: 14px 0 0;
  padding-top: 10px;
  border-top: 2px dashed ${T.panelEdge};
  font-size: 15px;
  color: ${T.text};
}
.hud-notes-by { display: block; margin-top: 4px; text-align: right; color: ${T.accent}; }
.hud-map {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  max-height: 52vh;
  margin: 0 auto 12px;
  background: ${COUNTRY} center / 100% 100%;
  border-radius: ${cut(T.radius)};
  box-shadow: ${laid(2)};
  overflow: hidden;
}
.hud-map-paths {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.hud-map-paths line {
  stroke: ${T.accent};
  stroke-width: 3px;
  stroke-dasharray: 6 5;
  vector-effect: non-scaling-stroke;
  stroke-linecap: round;
}
.hud-map-paths line.hud-map-unknown { stroke: ${T.text}; opacity: 0.4; }
.hud-map-paths line.hud-map-out { stroke-width: 5px; }
.hud-map-compass {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-areas: '. north .' 'west centre east' '. south .';
  gap: 8px;
  align-items: center;
  margin: 4px 0 12px;
}
.hud-map-centre {
  grid-area: centre;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 8px 4px;
  text-align: center;
  border-radius: ${cut(T.radius)};
  background: ${T.glow};
  box-shadow: ${laid(2)};
}
.hud-map-side { display: grid; gap: 6px; }
.hud-map-side[data-side='north'] { grid-area: north; }
.hud-map-side[data-side='south'] { grid-area: south; }
.hud-map-side[data-side='east'] { grid-area: east; }
.hud-map-side[data-side='west'] { grid-area: west; }
.hud .hud-map-way {
  min-height: ${T.touchMin}px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 6px 4px;
  text-align: center;
  font-size: 15px;
  border-radius: ${cut(10)};
  background: ${T.card};
  box-shadow: ${laid(1)};
  overflow-wrap: anywhere;
}
.hud-map-way small { font-size: 14px; color: ${T.muted}; }
.hud-map-way span, .hud-map-centre strong { font-size: 15px; overflow-wrap: anywhere; }
.hud-map-centre { min-width: 0; }
.hud-map-hint { color: ${T.muted}; font-size: 15px; }
.hud .hud-map-place {
  position: absolute;
  /* Not transform, which a button's :active nudge replaces, jumping it from under her finger. */
  translate: -50% -50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  min-width: 64px;
  padding: 4px 8px;
  border: none;
  background: none;
  box-shadow: none !important;
  font-size: 16px;
}
.hud-map-mark { font-size: 28px; line-height: 1; }
.hud-map-name {
  padding: 1px 6px;
  border-radius: 8px 6px 9px 7px;
  background: ${T.card};
  box-shadow: 0 1px 2px ${T.shadow};
  white-space: nowrap;
}
.hud-map-here .hud-map-name { background: ${T.glow}; }
.hud-map-unfound { opacity: 0.75; }
.hud-map-pin { font-size: 14px; color: ${T.accent}; }
.hud-map .hud-map-pin { padding: 0 4px; border-radius: 5px; background: ${T.card}; }
.hud-fade {
  position: absolute;
  inset: 0;
  background: ${T.dark};
  opacity: 0;
  pointer-events: none;
}
.hud-fade.fading { animation: hud-fade-in 320ms ease-out forwards; }
.hud-flash {
  position: absolute;
  inset: 0;
  background: ${T.flash};
  opacity: 0;
  pointer-events: none;
  animation: hud-fade-in 420ms ease-out;
}
.hud-polaroid {
  margin: 8px auto 4px;
  width: fit-content;
  padding: 10px 10px 6px;
  background: ${T.polaroid};
  border-radius: 4px;
  box-shadow: 0 5px 14px ${T.dim};
  transform: rotate(-2deg);
}
.hud-photo-picture { display: block; }
.hud-polaroid figcaption {
  margin-top: 8px;
  text-align: center;
  font-size: 15px;
  color: ${T.polaroidInk};
}
@keyframes hud-fade-in { from { opacity: 1; } to { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .hud-fade.fading, .hud-flash { animation-duration: 1ms; }
}
/* What she got lands: the bag or her Candy bumps as it arrives (V1's E1). */
.hud-bump { animation: hud-bump 420ms ease-out 300ms; }
@keyframes hud-bump {
  0% { transform: none; }
  35% { transform: scale(1.18) translateY(-2px); }
  70% { transform: scale(0.96); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .hud-bump { animation: none; }
}
/*
 * Sheets slide up over a backdrop that eases in, and slide away as they close; the title fades
 * into the town and his words fade in (V1's E4). \`hud/dom.ts\`'s \`SHEET_LEAVE_MS\` and
 * \`TitleScreen.ts\`'s \`TITLE_FADE_MS\` match the times here.
 */
/* V1's L5: it rises quickly and settles slowly, the backdrop easing in a beat behind it. */
.hud-sheet { animation: hud-sheet-up 260ms cubic-bezier(0.16, 1, 0.3, 1); }
.hud-backdrop { animation: hud-backdrop-in 300ms cubic-bezier(0.4, 0, 0.2, 1); }
.hud-sheet.hud-sheet-leaving {
  animation: hud-sheet-down 160ms cubic-bezier(0.5, 0, 0.75, 0) forwards;
  pointer-events: none;
}
.hud-backdrop-leaving {
  position: absolute;
  inset: 0;
  background: ${T.dim};
  pointer-events: none;
  animation: hud-backdrop-out 160ms cubic-bezier(0.4, 0, 1, 1) forwards;
}
.hud-title.hud-title-leaving { pointer-events: none; animation: hud-title-out 420ms ease-in forwards; }
.hud-dedication { animation: hud-backdrop-in 420ms ease-out; }
@keyframes hud-sheet-up { from { transform: translateY(100%); } to { transform: none; } }
@keyframes hud-sheet-down { from { transform: none; } to { transform: translateY(100%); } }
@keyframes hud-backdrop-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes hud-backdrop-out { from { opacity: 1; } to { opacity: 0; } }
@keyframes hud-title-out { from { opacity: 1; } to { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .hud-sheet, .hud-backdrop, .hud-dedication { animation: none; }
}
.hud-title, .hud-dedication {
  position: absolute;
  inset: 0;
  pointer-events: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: calc(env(safe-area-inset-top) + 24px) 20px calc(env(safe-area-inset-bottom) + 24px);
  box-sizing: border-box;
  text-align: center;
  color: ${T.onDark};
  background: linear-gradient(${T.dark}, ${T.stage});
}
/* The title is the whole screen: a pop-up book open at her house, its words on the sky and the grass. */
.hud-title { isolation: isolate; justify-content: flex-start; gap: 8px; padding-top: calc(env(safe-area-inset-top) + 32px); }
.hud-title h1 {
  display: flex;
  margin: 0;
  font: 400 min(15.6vw, 68px)/1 ${T.sign};
  color: ${T.glow};
}
/* Each letter snipped and laid down by hand, on a sheet of its own shade. */
.hud-title h1 span {
  display: inline-block;
  rotate: calc(var(--tilt) * 1deg);
  translate: 0 calc(var(--drop) * 1px);
  text-shadow: 0 2px 0 ${T.accentButton}, 0 4px 0 ${T.accentShade}, 0 7px 8px ${T.dim};
}
.hud-title-line { margin: 0; font: 600 20px ${T.display}; text-shadow: 0 1px 3px ${T.dark}; }
.hud-title-dedication {
  margin: 0;
  max-width: 32ch;
  font-size: 16px;
  line-height: 1.35;
  color: ${T.onDark};
  /* On a festival's day it runs down as far as the moon, so it brings its own dark with it. */
  text-shadow: 0 1px 2px ${T.dark}, 0 0 7px ${T.dark}, 0 0 14px ${T.dark};
}
.hud-title-festival { margin: 0; font: 600 22px/1.2 ${T.display}; color: ${T.glow}; text-shadow: 0 1px 2px ${T.dark}, 0 0 7px ${T.dark}, 0 0 14px ${T.dark}; }
/* Its mark, lit from behind: a bat is as dark as the sky. */
.hud-title-festival .hud-glyph { filter: drop-shadow(0 0 1px ${T.glow}) drop-shadow(0 0 3px ${T.glow}); }
.hud-title-festival small { display: block; font: 400 15px ${T.font}; color: ${T.onDark}; }
/* Down in the grass along the foot, under her thumb; the words keep to the sky. */
.hud .hud-title-begin { min-width: 220px; min-height: 54px; margin-top: auto; font-size: 24px; }
.hud-dedication { gap: 20px; background: ${NIGHT} 50% 100% / cover; }
.hud-dedication-line {
  margin: 0;
  max-width: 18ch;
  font-size: 28px;
  line-height: 1.35;
  color: ${T.onDark};
  text-wrap: balance;
}
.hud-dedication-signed { margin: 0; font: 600 26px ${T.display}; color: ${T.glow}; }
.hud-dedication-reply { min-width: 96px; font-size: 26px; }

/*
 * A phone turned on its side (0.2.2): one thin strip along the bottom, what was along the top
 * (her Candy, the day, Settings) at its left and the quick bar, bag and the tray at its right, so the
 * world keeps the whole width and nearly all the height. The bars down either side of 0.2.1 hid
 * too much of it.
 */
@media (orientation: landscape) and (max-height: 560px) {
  .hud {
    grid-template-rows: minmax(0, 1fr) auto;
    grid-template-columns: auto minmax(0, 1fr);
  }
  .hud-view { grid-row: 1; grid-column: 1 / -1; }
  .hud-top {
    grid-row: 2;
    grid-column: 1;
    padding-top: 6px;
    padding-bottom: calc(env(safe-area-inset-bottom) + 6px);
    padding-right: 4px;
    background: ${T.barShade};
    filter: none;
  }
  .hud-top::after { display: none; }
  .hud-top .hud-trim { display: none; }
  .hud-bottom { grid-row: 2; grid-column: 2; padding-left: 4px; }
  /*
   * A sheet on its side is two columns, the whole height: its head and foot (the title, the search
   * and filters, a thing's card, Done) down the left, the head scrolling if they're crowded, and
   * its body on the right. Stacked, the head and a card left the body no room at all.
   */
  .hud-sheet {
    max-width: 860px;
    height: calc(100% - 8px);
    max-height: none;
    margin: 0 auto;
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    grid-template-rows: minmax(0, 1fr) auto;
  }
  .hud-sheet-head { grid-column: 1; grid-row: 1; min-height: 0; overflow-y: auto; }
  .hud-sheet-body {
    grid-column: 2;
    grid-row: 1 / span 2;
    padding-top: 18px;
    padding-left: 10px;
    padding-bottom: calc(env(safe-area-inset-bottom) + 10px);
    border-left: 2px dashed ${T.panelEdge};
  }
  .hud-sheet-foot { grid-column: 1; grid-row: 2; }
  .hud-sheet h2 { margin-bottom: 8px; }
  .hud-title {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: auto auto minmax(0, 1fr) auto auto;
    justify-items: center;
    column-gap: 24px;
    row-gap: 4px;
    padding: calc(env(safe-area-inset-top) + 10px) calc(env(safe-area-inset-right) + 24px)
      calc(env(safe-area-inset-bottom) + 14px) calc(env(safe-area-inset-left) + 24px);
  }
  .hud-title > :not(.hud-title-art) { grid-column: 1; margin-top: 0; }
  .hud-title-art::after { display: none; }
  .hud-title h1 { grid-row: 1; grid-column: 1 / -1 !important; font-size: 52px; }
  .hud-title-line { grid-row: 2; grid-column: 1 / -1 !important; }
  .hud-title-festival { grid-row: 4; }
  .hud-title-dedication { grid-row: 5; max-width: none; }
  .hud .hud-title-begin { grid-column: 2; grid-row: 4 / span 2; align-self: center; }
}

/*
 * V1's L5 (decision 295): the game's own pictures wherever an emoji sat, at 16 CSS pixels in a line
 * or 32 on a button, now cut from paper (decision 392). A button is a tag laid on the bar, which
 * sinks as it's pressed; her purse, which is only to read, is a slot cut in it instead, so the
 * day's chip beside it reads as the button it is.
 */
.hud-glyph { display: inline-block; flex: none; vertical-align: -3px; pointer-events: none; }
.hud-round .hud-glyph { display: block; margin: auto; }
.hud-price-tag { display: inline-flex; align-items: center; gap: 4px; vertical-align: middle; }
.hud-round,
.hud .hud-today {
  box-shadow: ${laid(2)};
  transition: transform 90ms ease-out, box-shadow 90ms ease-out;
}
.hud-round:active,
.hud .hud-today:active {
  transform: translateY(2px);
  box-shadow: ${laid(0)};
}
.hud .hud-today .hud-glyph { vertical-align: -3px; }
.hud-today-on, .hud-today-left { margin-left: 3px; }
.hud-today-window { margin-right: 4px; }
.hud-candy {
  gap: 6px;
  background: ${T.barShade};
  box-shadow: inset 0 2px 3px ${T.dark}, 0 1px 0 ${T.barLit};
}
/* Her Candy counts to what she has (\`countUp.ts\`), its figures one width so it doesn't jitter. */
.hud-candy-n { font-variant-numeric: tabular-nums; }
.hud-candy-n.hud-counting { color: ${T.glow}; text-shadow: 0 0 8px ${T.glow}; }
.hud-toast-pictured { display: flex; align-items: center; gap: 10px; text-align: left; }
.hud-hearts { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; }
.hud-neighbour .hud-hearts { margin: 2px 0; }
.hud-fact .hud-glyph, .hud-band .hud-glyph { margin-right: 2px; }
.hud-fair-tally { display: flex; justify-content: center; gap: 6px; }
.hud-fair-target .hud-glyph { display: block; margin: auto; }
/* The night sky (1.5's G4): the telescope's view, tonight's constellations, and her star chart. */
.hud-sky-stage {
  display: block;
  margin: 4px auto 8px;
  touch-action: none;
  border-radius: ${cut(T.radius)};
  box-shadow: ${laid(2)};
}
.hud-sky-view { width: 100%; }
/* Room kept for its longest words, so the stage never shifts under her finger as they change. */
.hud-sky-message { text-align: center; min-height: 5.6em; }
.hud-sky-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: 8px; }
.hud-sky-chip {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border-radius: 18px;
}
.hud .hud-sky-chip[aria-pressed='true'] { background: ${T.glow}; }
.hud-sky-chart {
  display: block;
  width: 100%;
  max-width: 480px;
  margin: 4px auto 8px;
  border-radius: ${cut(T.radius)};
  box-shadow: ${laid(2)};
}
.hud-cal-icon .hud-glyph, .hud-map-mark .hud-glyph { display: block; }
.hud-seed > .hud-glyph { align-self: center; }
/* A heart won pops in, each after the last. */
.hud-heart-pop {
  animation: hud-heart-pop 480ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
  animation-delay: calc(var(--i, 0) * 110ms + 220ms);
}
@keyframes hud-heart-pop {
  0% { transform: scale(0.3); filter: brightness(1.8); }
  60% { transform: scale(1.35); }
  100% { transform: none; filter: none; }
}
/* What's new drops in and settles, and the dot on a button with it. */
.hud-new { animation: hud-settle 520ms cubic-bezier(0.34, 1.56, 0.64, 1) both; transform-origin: 50% 100%; }
.hud-round[data-new]::after { animation: hud-dot-settle 420ms cubic-bezier(0.34, 1.56, 0.64, 1) both; }
@keyframes hud-settle {
  0% { transform: translateY(-6px) scale(1.25); opacity: 0; }
  60% { transform: translateY(1px) scale(0.95); opacity: 1; }
  100% { transform: none; }
}
@keyframes hud-dot-settle {
  0% { transform: scale(0); }
  60% { transform: scale(1.3); }
  100% { transform: none; }
}
/* The title (V1's L5): it fades up out of the dark, and bats cross the sky over her house. */
.hud-title { animation: hud-title-in 700ms ease-out both; }
@keyframes hud-title-in { from { opacity: 0; } to { opacity: 1; } }
.hud-title-art { position: absolute; inset: 0; z-index: -1; overflow: hidden; line-height: 0; }
/* The night drawn down a little over what's behind the words: on a short phone, or a festival's
   day, they run on as far as the moon. */
.hud-title-art::after {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 290px;
  background: linear-gradient(rgba(27, 18, 54, 0.55) 62%, rgba(27, 18, 54, 0));
}
.hud-title-picture { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 0 100%; }
.hud-title-bat {
  position: absolute;
  top: calc(var(--y) * 1%);
  left: -12%;
  width: calc(16px * var(--scale));
  height: calc(11px * var(--scale));
  animation: hud-bat-cross var(--seconds) linear var(--after) infinite both;
}
.hud-title-bat img { position: absolute; inset: 0; width: 100%; height: 100%; }
.hud-title-bat img:first-child { animation: hud-bat-flap 360ms steps(1) infinite; }
.hud-title-bat img + img { animation: hud-bat-flap 360ms steps(1) -180ms infinite; }
@keyframes hud-bat-cross {
  0% { left: -12%; transform: translateY(0); }
  25% { transform: translateY(calc(3px * var(--scale))); }
  50% { transform: translateY(0); }
  75% { transform: translateY(calc(-2px * var(--scale))); }
  100% { left: 104%; transform: translateY(0); }
}
@keyframes hud-bat-flap { 0% { opacity: 1; } 50% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .hud-title { animation: none; }
  .hud-title-bat { animation: none; left: calc(var(--x) * 1%); }
  .hud-title-bat img:first-child { animation: none; }
  .hud-title-bat img + img { animation: none; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .hud-heart-pop, .hud-new, .hud-round[data-new]::after { animation: none; }
  .hud-round, .hud .hud-today { transition: none; }
}
`;

let injected = false;

export function injectHudStyles(): void {
  if (injected) return;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.append(style);
  injected = true;
}
