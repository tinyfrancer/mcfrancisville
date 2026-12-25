import { openBag, type BagApi, type FreshApi } from './BagSheet';
import { openBroom, type BroomApi } from './BroomSheet';
import { openRod, type RodApi } from './RodSheet';
import { bedCard, type BedApi, type BedSpot } from './BedCard';
import { openCabinet, openMuseum, type CabinetApi } from './CabinetSheet';
import { openCalendar, shortDate, WINDOW_GLYPH, type CalendarApi } from './CalendarSheet';
import { el, moving, sheetOpen } from './dom';
import { glyph } from './glyph';
import { countUp } from './countUp';
import { openStove, openWorkbench, type CraftApi } from './CraftSheet';
import { decorBar, openStorage, type HomeApi } from './HomeSheets';
import { openDisplay, type DisplayApi } from './DisplaySheet';
import { readDismissedAt, shouldShowInstallHint, writeDismissedAt } from './installHint';
import { openCreator, openSalon, openWardrobe } from './LookSheets';
import { openTitle, type TitleApi } from './TitleScreen';
import type { LookApi } from './pickers';
import type { Toast } from './messages';
import { toastLine } from './ToastLine';
import { countdown } from './messages';
import { openSeeds, type FarmApi } from './SeedSheet';
import { openSettings, type SaveApi, type SoundApi, type ViewApi } from './SettingsSheet';
import { openMail, type MailApi } from './MailSheet';
import { mealChips, type MealsApi } from './MealChips';
import { openMap, type MapApi } from './MapSheet';
import { openNotes, whatsNew, type NotesApi } from './NotesCard';
import { openPhoto } from './PhotoCard';
import { openCamera, type CameraApi } from './CameraSheet';
import { openShop, type ShopApi } from './ShopSheet';
import { openCatalogue, type CatalogueApi } from './CatalogueSheet';
import { openPet, type PetApi } from './PetSheet';
import { quickBar, type QuickApi } from './QuickBar';
import { openCorkboard, type MysteryApi } from './CorkboardSheet';
import { openReveal } from './RevealSheet';
import { openNotices, type NoticeApi } from './NoticeSheet';
import { openStall, type StallApi } from './StallSheet';
import { openBarn, type BarnApi } from './BarnSheet';
import { openCoop, type CoopApi } from './CoopCard';
import { openWell, type WellApi } from './WellCard';
import { openPresents, type PresentsApi } from './PresentsSheet';
import { openFair, type FairApi } from './FairSheet';
import { openSky, type SkyApi } from './SkySheet';
import type { ActivityId } from '../data/activities';
import { openNeighbours, type NeighboursApi } from './NeighboursSheet';
import { openGreeting, openTalk, type GreetingCard, type TalkApi } from './TalkSheet';
import { openFirstDay, type FirstDayApi } from './FirstDayCard';
import { hintOnce } from './hints';
import { markTodaySeen, todaySeen } from './todaySeen';
import { hasFresh } from '../systems/today';
import { CALENDAR } from '../data/calendar';
import type { Glyph } from '../data/glyphs';
import { trimOn } from '../data/trims';
import type { PetId, ShelfId, ShopId, VillagerId } from '../types/ids';
import { injectHudStyles } from './styles';

export interface HudOptions {
  save: SaveApi;
  sound: SoundApi;
  /** How close the camera is on this phone (decision 290). */
  view: ViewApi;
  looks: LookApi;
  bag: BagApi;
  fresh: FreshApi;
  farm: FarmApi;
  shop: ShopApi;
  /** Ollie's catalogue, at his post counter (0.3's S1). */
  catalogue: CatalogueApi;
  home: HomeApi;
  /** A display piece at home: what's on show in it (0.3's H2). */
  display: DisplayApi;
  craft: CraftApi;
  /** The same as the workbench's, for the stove's dishes (phase R). */
  stove: CraftApi;
  /** What her meals are doing, for the chips in the top bar (0.3's A4). */
  meals: MealsApi;
  talk: TalkApi;
  neighbours: NeighboursApi;
  mail: MailApi;
  cabinet: CabinetApi;
  pets: PetApi;
  mystery: MysteryApi;
  map: MapApi;
  calendar: CalendarApi;
  notices: NoticeApi;
  stall: StallApi;
  barn: BarnApi;
  /** The hens' coop at Boo Acres (1.6's X3). */
  coop: CoopApi;
  /** The wishing well on the square (1.7's Y2). */
  well: WellApi;
  /** The presents under the square's tree (1.8's Christmas). */
  presents: PresentsApi;
  fair: FairApi;
  /** The night sky through a telescope (1.5's G4). */
  sky: SkyApi;
  /** Her camera, the photo mode (1.5's G5). */
  camera: CameraApi;
  quick: QuickApi;
  broom: BroomApi;
  rod: RodApi;
  bed: BedApi;
  title: TitleApi;
  notes: NotesApi;
  /** Cody's list for her first day (V1's R1). */
  firstDay: FirstDayApi;
  standalone: boolean;
}

/** What the game may open on the HUD from outside it. */
export interface Hud {
  element: HTMLElement;
  /** The world's room between the bars (0.2's U1): the canvas is fitted to it, never under a bar. */
  viewport: HTMLElement;
  /** The title screen, and his dedication after it the first time; then `onStart`. */
  openTitle(onStart: () => void): void;
  /** The mayor's notes the first time she opens a new version; then `onDone`. */
  whatsNew(onDone: () => void): void;
  openCreator(onDone: () => void): void;
  /** Opens the salon, unless a sheet is already up. */
  openSalon(): void;
  /** Asks which seed to plant, unless a sheet is already up. */
  openSeeds(): void;
  /** Opens a shop's counter, unless a sheet is already up. */
  openShop(shop: ShopId): void;
  /** Opens Ollie's catalogue at his post counter, unless a sheet is already up (0.3's S1). */
  openCatalogue(): void;
  /** Opens her storage chest, unless a sheet is already up. */
  openStorage(): void;
  /** Opens the display piece she walked up to, unless a sheet is already up (0.3's H2). */
  openDisplay(): void;
  /** Opens her workbench, unless a sheet is already up. */
  openWorkbench(): void;
  openStove(): void;
  /** Talks to a neighbour, unless a sheet is already up; false if one was. */
  openTalk(id: VillagerId): boolean;
  /** Opens her mailbox, unless a sheet is already up. */
  openMail(): void;
  /** Opens her broom at its stand, unless a sheet is already up (0.2's P1). */
  openBroom(): void;
  /** Opens Wrapunzel's museum, unless a sheet is already up. */
  openMuseum(): void;
  /** Opens her mystery corkboard, unless a sheet is already up. */
  openCorkboard(): void;
  /** Meeting the mayor at the castle (V1's P3b): over whatever was up, as it happens once. */
  openReveal(lines: readonly string[]): void;
  /** Opens the noticeboard by the square, unless a sheet is already up. */
  openNotices(): void;
  /** Opens the honesty stall at the farm gate, unless a sheet is already up. */
  openStall(): void;
  /** Opens the barn's wall at Boo Acres, unless a sheet is already up (0.3's F2). */
  openBarn(): void;
  /** Opens the hens' coop at Boo Acres, unless a sheet is already up (1.6's X3). */
  openCoop(): void;
  /** Opens the wishing well's card, unless a sheet is already up (1.7's Y2). */
  openWell(): void;
  /** Unwrapping what's under the square's tree, unless a sheet is already up (1.8). */
  openPresents(): void;
  /** Opens a stall at the fairground, or the fortune table, unless a sheet is already up (0.2's M2). */
  openFair(id: ActivityId): void;
  /** Opens the night sky through a telescope, unless a sheet is already up (1.5's G4). */
  openSky(): void;
  /** Sees to a pet, unless a sheet is already up; false if one was. */
  openPet(id: PetId): boolean;
  /** A neighbour says one thing, and she answers, over whatever sheet is up. */
  greet(card: GreetingCard): void;
  /** A line across the top for a moment: what she just found. */
  toast(toast: Toast): void;
  /** Cody's list for her first day (V1's R1), unless a sheet is up; its button and glows woken. */
  openFirstDay(): void;
  /** Their photo at the Halloween party, flash and all, over whatever's up (0.2's J4). */
  photo(picture: HTMLCanvasElement, caption: string, print?: () => Promise<Blob | null>): void;
  /** Lifts her camera, unless a sheet is up or it already is (1.5's G5). */
  openCamera(): void;
  /** Whether her camera is up. */
  cameraUp(): boolean;
  /** Fades the game in from dark, as she comes into a new place. */
  fade(): void;
  /** The bag or her Candy gives a little bump, as what she got lands (V1's E1). */
  bump(what: 'bag' | 'purse'): void;
  /** Keeps a bed's pop-up over its bed, where the camera has it this frame. */
  placeBed(spot: BedSpot | null): void;
  /** Where she is on the page this frame (client y), so a toast can keep out of her way. */
  playerAt(clientY: number): void;
}

function cornerButton(className: string, label: string, icon: Glyph, onClick: () => void) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `hud-round ${className}`;
  button.setAttribute('aria-label', label);
  button.append(glyph(icon, 32));
  button.addEventListener('click', onClick);
  return button;
}

/**
 * The overlay over the game. It is `pointer-events: none` with each control opting back in, so a
 * tap anywhere else falls straight through to the town.
 */
export function mountHud(root: HTMLElement, options: HudOptions): Hud {
  injectHudStyles();
  const hud = document.createElement('div');
  hud.className = 'hud';
  // The frame (0.2's U1, decision 135): a bar along the top for what she has and what day it is,
  // one along the bottom for what she can do, and the world between them, never under them, so
  // every edge of a place is in reach.
  const top = el('div', { className: 'hud-bar hud-top' });
  const viewport = el('div', { className: 'hud-view' });
  const bottom = el('div', { className: 'hud-bar hud-bottom' });
  hud.append(top, viewport, bottom);
  // Over the world only, never the bars.
  const fader = el('div', { className: 'hud-fade' });
  viewport.append(fader);

  // Her Candy, first along the top. It's only to read, and it counts up to what she has (V1's L5).
  const purse = el('div', { className: 'hud-candy' });
  purse.setAttribute('aria-label', 'Candy');
  const amount = el('span', { className: 'hud-candy-n' });
  purse.append(glyph('candy', 32), amount);
  const counter = countUp(amount, options.shop.candy(), moving);
  options.shop.onCandy((now) => counter.to(now));

  // The day beside it: its window and date, and what's on, a tap away from the calendar.
  const day = el('button', { type: 'button', className: 'hud-today' });
  // A little something for the month at the end of the bar (question 53), just to look at.
  const trim = el('span', { className: 'hud-trim' });
  trim.setAttribute('aria-hidden', 'true');
  const showDay = () => {
    const today = options.calendar.today();
    const on = today.happening[0];
    const { festival } = today;
    // The window's icon is its own, so it can wait while a meal's chip needs the room.
    day.replaceChildren(
      el('span', { className: 'hud-today-window' }, glyph(WINDOW_GLYPH[today.window])),
      el('span', { className: 'hud-today-date' }, shortDate(today.day)),
    );
    if (on) day.append(el('span', { className: 'hud-today-on' }, glyph({ mark: on })));
    // A festival counts down on the chip till its big day, which is marked like any other.
    if (festival && festival.left > 0) {
      const days = festival.left === 1 ? '1 day' : `${festival.left} days`;
      day.append(
        el('span', { className: 'hud-today-on' }, glyph({ mark: festival.id })),
        el('span', { className: 'hud-today-left' }, days),
      );
    }
    const what = today.happening.map((id) => CALENDAR[id].name);
    if (festival) what.push(CALENDAR[festival.id].name, countdown(festival));
    day.setAttribute('aria-label', ['Calendar', today.window, ...what].join(', '));
    const season = trimOn(today.day);
    trim.replaceChildren(glyph(season.icon));
    trim.title = season.name;
  };
  day.addEventListener('click', () => openCalendar(hud, options.calendar));
  // On her first day, the chip glows until she first taps it (V1's R1).
  const todayHint = hintOnce(day, 'today', options.firstDay.open);
  // A dot on the chip while Today has something she hasn't seen since she last looked (V1's R2).
  const showTodayDot = () =>
    day.toggleAttribute('data-new', hasFresh(options.calendar.upNow(), todaySeen()));
  day.addEventListener('click', () => {
    markTodaySeen(options.calendar.upNow().map((line) => line.key));
    showTodayDot();
  });
  showTodayDot();
  options.calendar.onUpNow(showTodayDot);
  showDay();
  options.calendar.onChange(showDay);
  const settings = cornerButton('hud-settings', 'Settings', 'settings', () =>
    openSettings(
      hud,
      options.save,
      options.sound,
      (notes) => openNotes(hud, options.notes, notes),
      options.view,
    ),
  );
  // Her neighbours (0.2's U3): how close each is and where they are just now.
  const neighbours = cornerButton('hud-neighbours', 'Neighbours', 'neighbours', () =>
    openNeighbours(hud, options.neighbours),
  );
  // What a meal is doing, a tap from what it does (0.3's A4); the toast line comes later.
  const meals = mealChips(options.meals, (toast) => api.toast(toast));
  top.append(purse, day, trim, meals.element, neighbours, settings);

  // Her camera (1.5's G5): the viewfinder over the town, the bars down to a strip.
  let camera: { close(): void } | null = null;
  const liftCamera = () => {
    if (camera || sheetOpen(hud)) return;
    bottom.removeAttribute('data-open');
    camera = openCamera(hud, viewport, bottom, options.camera, () => (camera = null));
  };

  // What she's holding, outdoors; the decorating bar, at home while she decorates.
  const quick = quickBar(
    options.quick,
    () => {
      if (!sheetOpen(hud)) openRod(hud, options.rod, () => quick.render());
    },
    () => liftCamera(),
  );
  options.quick.onChange(quick.render);
  const home = options.home;
  const bar = decorBar(hud, home);

  // Her things and the map, always along the bottom.
  const menu = el('div', { className: 'hud-menu' });
  menu.setAttribute('role', 'toolbar');
  menu.setAttribute('aria-label', 'Your things');
  const decorate = cornerButton('hud-decorate', 'Decorate', 'decorate', () =>
    home.startDecorating(),
  );
  const bag = cornerButton('hud-bag-button', 'Bag', 'bag', () => openBag(hud, options.bag));
  const closet = cornerButton('hud-closet', 'Closet', 'closet', () =>
    openWardrobe(hud, options.looks),
  );
  const cabinet = cornerButton('hud-cabinet', 'Curiosity Cabinet', 'book', () =>
    openCabinet(hud, options.cabinet),
  );
  // Outdoors on a phone held upright, the quick bar and the menu share one row: the bag stays,
  // and the rest wait in a little tray behind "more" (0.2.1), so the bar is one thumb high.
  const extras = el('div', { className: 'hud-menu-more' });
  // Her yard's (0.3's H5), in the tray while she stands in it.
  const decorateYard = cornerButton('hud-decorate-yard', 'Decorate your yard', 'plant', () =>
    home.startDecorating(),
  );
  extras.append(
    decorateYard,
    closet,
    cornerButton('hud-map-button', 'Map', 'map', () => openMap(hud, options.map)),
    cabinet,
    cornerButton('hud-camera-open', 'Camera', 'camera', liftCamera),
  );
  const more = cornerButton('hud-more', 'More', 'more', () =>
    bottom.toggleAttribute('data-open', !bottom.hasAttribute('data-open')),
  );
  extras.addEventListener('click', () => bottom.removeAttribute('data-open'));
  // Cody's list, first in the tray while a step of her first day is still to do (V1's R1), and
  // the tray glowing until she first opens it.
  const firstDay = cornerButton('hud-first-day-button', 'Your first day', 'scroll', () =>
    openFirstDay(hud, options.firstDay),
  );
  extras.prepend(firstDay);
  const moreHint = hintOnce(more, 'more', options.firstDay.open);
  const showFirstDay = () => {
    firstDay.hidden = !options.firstDay.open();
    todayHint.refresh();
    moreHint.refresh();
  };
  showFirstDay();
  options.firstDay.onChange(showFirstDay);
  document.addEventListener('pointerdown', (e) => {
    const target = e.target as Node | null;
    if (target && !extras.contains(target) && !more.contains(target)) {
      bottom.removeAttribute('data-open');
    }
  });
  menu.append(decorate, bag, extras, more);
  bottom.append(quick.element, bar.element, menu);
  const compact = () => {
    bottom.toggleAttribute('data-compact', !quick.element.hidden);
    if (quick.element.hidden) bottom.removeAttribute('data-open');
  };
  compact();
  options.quick.onChange(compact);
  // Decorating takes the menu's row, so the bar keeps its height and the room doesn't jump.
  const showHome = () => {
    const decorating = home.selected() !== undefined;
    decorate.hidden = !home.indoors() || decorating;
    decorateYard.hidden = !home.inYard() || decorating;
    menu.hidden = decorating;
    bar.render();
  };
  showHome();
  home.onChange(showHome);

  // A little dot on a button while something new is waiting behind it.
  const dotted: [HTMLElement, ShelfId][] = [
    [bag, 'bag'],
    [closet, 'closet'],
    [cabinet, 'cabinet'],
    [decorate, 'storage'],
  ];
  const showFresh = () => {
    const counts = options.fresh.counts();
    for (const [button, shelf] of dotted) button.toggleAttribute('data-new', counts[shelf] > 0);
    more.toggleAttribute('data-new', counts.closet > 0 || counts.cabinet > 0);
  };
  showFresh();
  options.fresh.onChange(showFresh);

  const now = Date.now();
  const showHint = shouldShowInstallHint({
    userAgent: navigator.userAgent,
    maxTouchPoints: navigator.maxTouchPoints,
    standalone: options.standalone,
    dismissedAt: readDismissedAt(),
    now,
  });
  if (showHint) {
    const card = document.createElement('div');
    card.className = 'hud-card hud-install';
    const text = document.createElement('p');
    text.textContent =
      'Add McFrancisVille to your Home Screen to keep your town safe: tap Share, then Add to Home Screen.';
    const ok = document.createElement('button');
    ok.type = 'button';
    ok.textContent = 'Got it';
    ok.addEventListener('click', () => {
      writeDismissedAt(Date.now());
      card.remove();
    });
    card.append(text, ok);
    viewport.append(card);
  }

  const toasts = toastLine(viewport);
  viewport.append(toasts.element);

  // A bed's pop-up, over the bed she tapped (phase P). After the toast, so a toast about something
  // else never covers what she's reading; every sheet still opens over it. It keeps to the world.
  const bed = bedCard(options.bed, () => {
    const room = viewport.getBoundingClientRect();
    return { top: room.top, bottom: room.bottom };
  });
  hud.append(bed.element);
  root.append(hud);
  const api: Hud = {
    element: hud,
    viewport,
    openTitle: (onStart) => openTitle(hud, options.title, onStart),
    whatsNew: (onDone) => whatsNew(hud, options.notes, onDone),
    photo: (picture, caption, print) => openPhoto(hud, picture, caption, print),
    openCreator: (onDone) => openCreator(hud, options.looks, onDone),
    openSalon() {
      if (!sheetOpen(hud)) openSalon(hud, options.looks);
    },
    openSeeds() {
      if (!sheetOpen(hud)) openSeeds(hud, options.farm);
    },
    openShop(shop) {
      if (!sheetOpen(hud)) openShop(hud, options.shop, shop);
    },
    openCatalogue() {
      if (!sheetOpen(hud)) openCatalogue(hud, options.catalogue);
    },
    openStorage() {
      if (!sheetOpen(hud)) openStorage(hud, home);
    },
    openDisplay() {
      if (!sheetOpen(hud)) openDisplay(hud, options.display);
    },
    openWorkbench() {
      if (!sheetOpen(hud)) openWorkbench(hud, options.craft);
    },
    openStove() {
      if (!sheetOpen(hud)) openStove(hud, options.stove);
    },
    openTalk(id) {
      if (sheetOpen(hud)) return false;
      openTalk(hud, options.talk, id);
      return true;
    },
    openMail() {
      if (!sheetOpen(hud)) openMail(hud, options.mail);
    },
    openBroom() {
      if (!sheetOpen(hud)) openBroom(hud, options.broom, () => openMap(hud, options.map));
    },
    openMuseum() {
      if (!sheetOpen(hud)) openMuseum(hud, options.cabinet);
    },
    openCorkboard() {
      if (!sheetOpen(hud)) openCorkboard(hud, options.mystery);
    },
    openReveal(lines) {
      openReveal(hud, options.mystery, lines);
    },
    openNotices() {
      if (!sheetOpen(hud)) openNotices(hud, options.notices);
    },
    openStall() {
      if (!sheetOpen(hud)) openStall(hud, options.stall);
    },
    openBarn() {
      if (!sheetOpen(hud)) openBarn(hud, options.barn);
    },
    openCoop() {
      if (!sheetOpen(hud)) openCoop(hud, options.coop);
    },
    openWell() {
      if (!sheetOpen(hud)) openWell(hud, options.well);
    },
    openPresents() {
      if (!sheetOpen(hud)) openPresents(hud, options.presents);
    },
    openFair(id) {
      if (!sheetOpen(hud)) openFair(hud, options.fair, id);
    },
    openSky() {
      if (!sheetOpen(hud)) openSky(hud, options.sky);
    },
    openPet(id) {
      if (sheetOpen(hud)) return false;
      openPet(hud, options.pets, id);
      return true;
    },
    greet(card) {
      openGreeting(hud, options.talk, card, (after) => api.toast({ text: after, icon: 'heart' }));
    },
    toast: toasts.show,
    openFirstDay() {
      showFirstDay();
      if (!sheetOpen(hud) && options.firstDay.open()) openFirstDay(hud, options.firstDay);
    },
    placeBed: bed.place,
    openCamera: liftCamera,
    cameraUp: () => camera !== null,
    playerAt: toasts.playerAt,
    bump(what) {
      const button = what === 'bag' ? bag : purse;
      // As `fade` does: off, a read of the layout, and on again restarts it.
      button.classList.remove('hud-bump');
      void button.offsetWidth;
      button.classList.add('hud-bump');
    },
    fade() {
      // Taking the class off and reading the layout restarts the animation from dark.
      fader.classList.remove('fading');
      void fader.offsetWidth;
      fader.classList.add('fading');
    },
  };
  return api;
}
