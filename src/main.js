import Reveal from 'reveal.js';
import {
	CalendarDays,
	CircleCheck,
	createIcons,
	FileCheck2,
	FileText,
	Gavel,
	Handshake,
	Landmark,
	MapPin,
	Scale,
	Section,
	Settings,
	Users,
	Vote,
} from 'lucide';
import tablerCalendarEvent from '@tabler/icons/outline/calendar-event.svg?raw';
import tablerShieldCheck from '@tabler/icons/outline/shield-check.svg?raw';
import tablerUserStar from '@tabler/icons/outline/user-star.svg?raw';

import 'reveal.js/reveal.css';
import './colors.css';
import './styles.css';

const stateVotes = {
	DEBW: 6,
	DEBY: 6,
	DEBE: 4,
	DEBB: 4,
	DEHB: 3,
	DEHH: 3,
	DEHE: 5,
	DEMV: 3,
	DENI: 6,
	DENW: 6,
	DERP: 4,
	DESL: 3,
	DESN: 4,
	DEST: 4,
	DESH: 4,
	DETH: 4,
};

const stateAnimationOrder = [
	'DESH',
	'DEMV',
	'DEHH',
	'DEHB',
	'DENI',
	'DEBE',
	'DEBB',
	'DEST',
	'DENW',
	'DEHE',
	'DETH',
	'DESN',
	'DERP',
	'DESL',
	'DEBW',
	'DEBY',
];

const tablerIcons = {
	'calendar-event': tablerCalendarEvent,
	'shield-check': tablerShieldCheck,
	'user-star': tablerUserStar,
};

function loadTablerIcons() {
	for (const target of document.querySelectorAll('[data-tabler-icon]')) {
		const source = tablerIcons[target.dataset.tablerIcon];
		if (source) target.innerHTML = source;
	}
}

async function loadStateMap() {
	const target = document.querySelector('.state-map');

	if (!target) return;

	try {
		const response = await fetch('/assets/bundesländer_svg.svg');
		if (!response.ok) throw new Error(`HTTP ${response.status}`);

		const source = await response.text();
		const documentNode = new DOMParser().parseFromString(source, 'image/svg+xml');
		const svg = documentNode.documentElement;

		svg.setAttribute('viewBox', '0 0 1000 1000');
		svg.removeAttribute('width');
		svg.removeAttribute('height');
		svg.setAttribute('role', 'img');
		svg.setAttribute('aria-label', 'Stimmenverteilung der deutschen Bundesländer');
		svg.querySelector('#points')?.remove();
		svg.querySelector('#label_points')?.remove();

		for (const path of svg.querySelectorAll('#features > path')) {
			const votes = stateVotes[path.id];
			const order = stateAnimationOrder.indexOf(path.id);
			const stateName = path.getAttribute('name') ?? path.id;

			path.classList.add('state-region', `state-region--${votes}`);
			path.style.setProperty('--state-order', String(order));
			path.setAttribute('tabindex', '0');
			path.setAttribute('role', 'button');
			path.setAttribute('aria-label', `${stateName}: ${votes} Stimmen`);
		}

		const map = document.importNode(svg, true);
		const popover = document.createElement('div');
		const interactionLayer = document.createElementNS('http://www.w3.org/2000/svg', 'g');
		let overlayRegion = null;
		let overlaySource = null;
		let pinnedRegion = null;

		interactionLayer.classList.add('state-interaction-layer');
		interactionLayer.setAttribute('aria-hidden', 'true');
		map.append(interactionLayer);

		popover.className = 'state-popover';
		popover.setAttribute('role', 'status');
		popover.setAttribute('aria-live', 'polite');
		popover.hidden = true;
		target.replaceChildren(map, popover);

		const renderRegionOverlay = (highlightedRegion = null) => {
			overlayRegion?.remove();
			overlaySource?.classList.remove('state-region--source-hidden');
			overlayRegion = null;
			overlaySource = null;

			if (!highlightedRegion) return;

			overlaySource = highlightedRegion;
			overlaySource.classList.add('state-region--source-hidden');
			overlayRegion = highlightedRegion.cloneNode(false);
			overlayRegion.removeAttribute('id');
			overlayRegion.removeAttribute('tabindex');
			overlayRegion.removeAttribute('role');
			overlayRegion.removeAttribute('aria-label');
			overlayRegion.classList.remove('state-region--active', 'state-region--source-hidden');
			overlayRegion.classList.add('state-region--overlay');
			overlayRegion.setAttribute('aria-hidden', 'true');
			interactionLayer.append(overlayRegion);
		};

		const positionPopover = (path, pointerEvent) => {
			const targetRect = target.getBoundingClientRect();
			const pathRect = path.getBoundingClientRect();
			const x = pointerEvent
				? pointerEvent.clientX - targetRect.left
				: pathRect.left + pathRect.width / 2 - targetRect.left;
			const y = pointerEvent
				? pointerEvent.clientY - targetRect.top
				: pathRect.top - targetRect.top;

			popover.style.left = `${Math.max(90, Math.min(targetRect.width - 90, x))}px`;
			popover.style.top = `${Math.max(78, y)}px`;
		};

		const showPopover = (path, pointerEvent) => {
			const stateName = path.getAttribute('name') ?? path.id;
			const votes = stateVotes[path.id];

			popover.replaceChildren();

			const name = document.createElement('strong');
			const value = document.createElement('span');
			name.textContent = stateName;
			value.textContent = `${votes} Stimmen`;
			popover.append(name, value);
			popover.hidden = false;
			positionPopover(path, pointerEvent);
		};

		const closePinnedRegion = () => {
			pinnedRegion?.classList.remove('state-region--active');
			pinnedRegion = null;
			popover.hidden = true;
			renderRegionOverlay();
		};

		for (const path of map.querySelectorAll('.state-region')) {
			path.addEventListener('pointerenter', (event) => {
				if (!pinnedRegion) {
					renderRegionOverlay(path);
					showPopover(path, event);
				}
			});

			path.addEventListener('pointermove', (event) => {
				if (!pinnedRegion) positionPopover(path, event);
			});

			path.addEventListener('pointerleave', () => {
				if (!pinnedRegion) {
					popover.hidden = true;
					renderRegionOverlay();
				}
			});

			path.addEventListener('click', (event) => {
				event.stopPropagation();

				if (pinnedRegion === path) {
					closePinnedRegion();
					return;
				}

				pinnedRegion?.classList.remove('state-region--active');
				pinnedRegion = path;
				path.classList.add('state-region--active');
				renderRegionOverlay(path);
				showPopover(path);
			});

			path.addEventListener('keydown', (event) => {
				if (event.key === 'Enter' || event.key === ' ') {
					event.preventDefault();
					path.dispatchEvent(new MouseEvent('click', { bubbles: true }));
				} else if (event.key === 'Escape') {
					closePinnedRegion();
				}
			});

			path.addEventListener('focus', () => {
				if (!pinnedRegion) {
					renderRegionOverlay(path);
					showPopover(path);
				}
			});

			path.addEventListener('blur', () => {
				if (!pinnedRegion) {
					popover.hidden = true;
					renderRegionOverlay();
				}
			});
		}

		document.addEventListener('click', closePinnedRegion);
	} catch (error) {
		target.classList.add('state-map--error');
		target.textContent = 'Karte konnte nicht geladen werden.';
		console.error('Failed to load the Bundesländer map:', error);
	}
}

const deck = new Reveal({
	width: 1920,
	height: 1080,
	margin: 0,
	minScale: 0.2,
	maxScale: 2,
	controls: true,
	controlsLayout: 'bottom-right',
	controlsBackArrows: 'visible',
	controlsTutorial: false,
	progress: true,
	center: false,
	keyboard: true,
	touch: true,
	transition: 'none',
	backgroundTransition: 'none',
});

await loadStateMap();
loadTablerIcons();
createIcons({
	icons: {
		CalendarDays,
		CircleCheck,
		FileCheck2,
		FileText,
		Gavel,
		Handshake,
		Landmark,
		MapPin,
		Scale,
		Section,
		Settings,
		Users,
		Vote,
	},
});
await deck.initialize();

const overviewToggle = document.querySelector('.overview-toggle');

overviewToggle?.addEventListener('click', () => deck.toggleOverview());

deck.on('overviewshown', () => {
	overviewToggle?.setAttribute('aria-pressed', 'true');
	overviewToggle?.setAttribute('aria-label', 'Übersicht schließen');
});

deck.on('overviewhidden', () => {
	overviewToggle?.setAttribute('aria-pressed', 'false');
	overviewToggle?.setAttribute('aria-label', 'Übersicht öffnen');
});
