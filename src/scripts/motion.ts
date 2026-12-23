/**
 * Section entrance animations.
 *
 * Markup: a `[data-group]` wraps elements marked `[data-move="rise|up|…"]`.
 * Groups below the fold are armed (paused on their first frame) and play once
 * when scrolled into view; `data-group="late"` waits until the group reaches the
 * middle of the screen, for moves that must be seen. Nothing is hidden without JavaScript, and nothing
 * moves under `prefers-reduced-motion`. The first screen is animated in CSS
 * (`.enter-*` in global.css) to avoid a flash before this script runs.
 */
const EASE = 'cubic-bezier(.16,.9,.3,1)';
const BACK = 'cubic-bezier(.3,1.5,.5,1)';

type Move = {
	/** First frame; the last one is read from the element's own styles. */
	from?: Keyframe;
	/** Full keyframes, when a simple from → rest is not enough. */
	frames?: Keyframe[];
	duration: number;
	easing: string;
	/** Delay between two elements of the same kind in a group. */
	stagger?: number;
	delay?: number;
};

const MOVES: Record<string, Move> = {
	rise: { from: { transform: 'translateY(70px)', clipPath: 'inset(0 0 100% 0)' }, duration: 750, easing: EASE, stagger: 110 },
	up: { from: { transform: 'translateY(48px)', opacity: 0 }, duration: 700, easing: EASE, stagger: 90 },
	left: { from: { transform: 'translateX(-100%)' }, duration: 850, easing: EASE, stagger: 100 },
	right: { from: { transform: 'translateX(100%)' }, duration: 850, easing: EASE, stagger: 100 },
	drop: { from: { transform: 'translateY(-160px) rotate(-14deg)', opacity: 0 }, duration: 950, easing: BACK },
	pop: { from: { transform: 'scale(.3) rotate(-12deg)', opacity: 0 }, duration: 700, easing: BACK },
	iris: { from: { clipPath: 'circle(0% at 50% 50%)' }, duration: 1000, easing: EASE, stagger: 160 },
	pixel: { from: { clipPath: 'inset(0 0 0 100%)' }, duration: 900, easing: 'steps(9)' },
	write: { from: { clipPath: 'inset(0 100% -10% 0)' }, duration: 900, easing: EASE, stagger: 260 },
	walkin: { from: { transform: 'translateX(-60vw) rotate(-5deg)' }, duration: 1700, easing: EASE },
	walkout: { from: { transform: 'translateX(60vw) rotate(5deg)' }, duration: 1700, easing: EASE },
	scatter: { duration: 900, easing: BACK, stagger: 45 },
	// The stamp hits the card once it has landed, and the card takes the blow.
	stamp: { from: { transform: 'scale(3.2) rotate(-16deg)', opacity: 0 }, duration: 300, easing: 'cubic-bezier(.7,0,1,.6)', delay: 1200 },
	jolt: {
		frames: [
			{ transform: 'none' },
			{ transform: 'translate(-5px,8px) rotate(-1.4deg)', offset: 0.25 },
			{ transform: 'translate(2px,-3px) rotate(.6deg)', offset: 0.6 },
			{ transform: 'none' }
		],
		duration: 340,
		easing: 'ease-out',
		delay: 1500
	}
};

export const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const live = new Set<Animation>();

function framesFor(el: HTMLElement, kind: string, move: Move, index: number): Keyframe[] {
	if (move.frames) return move.frames;
	const from: Keyframe = move.from ?? {
		transform: `translate(${((index * 67) % 220) - 110}%,${-60 - ((index * 41) % 90)}%) rotate(${((index * 53) % 160) - 80}deg)`,
		opacity: 0
	};
	const rest = getComputedStyle(el);
	const to: Keyframe = {};
	if (from.transform !== undefined) to.transform = rest.transform;
	if (from.opacity !== undefined) to.opacity = rest.opacity;
	if (from.clipPath !== undefined) {
		to.clipPath = kind === 'iris' ? 'circle(75% at 50% 50%)' : 'inset(0 0 -10% 0)';
	}
	return [from, to];
}

export function play(el: HTMLElement, index = 0, paused = false) {
	const kind = el.dataset.move ?? '';
	const move = MOVES[kind];
	if (!move || calm.matches) return;
	const animation = el.animate(framesFor(el, kind, move, index), {
		duration: move.duration,
		easing: move.easing,
		delay: (move.delay ?? 0) + index * (move.stagger ?? 0),
		fill: 'backwards'
	});
	if (paused) animation.pause();
	live.add(animation);
	animation.onfinish = () => live.delete(animation);
	return animation;
}

export function startMotion() {
	const groups = new Map<Element, Animation[]>();
	const trigger = (bottomMargin: number) => {
		const observer = new IntersectionObserver(
			(entries) => {
				for (const { isIntersecting, target } of entries) {
					if (!isIntersecting) continue;
					groups.get(target)?.forEach((animation) => animation.play());
					groups.delete(target);
					observer.unobserve(target);
				}
			},
			{ rootMargin: `0px 0px -${bottomMargin}% 0px` }
		);
		return observer;
	};
	const soon = trigger(16);
	const late = trigger(50);

	const stop = () => {
		live.forEach((animation) => animation.cancel());
		live.clear();
		groups.clear();
		soon.disconnect();
		late.disconnect();
	};

	if (!calm.matches) {
		document.querySelectorAll<HTMLElement>('[data-group]').forEach((group) => {
			const isLate = group.dataset.group === 'late';
			const line = window.innerHeight * (isLate ? 0.5 : 1);
			if (group.getBoundingClientRect().top < line) return;
			const count: Record<string, number> = {};
			const animations: Animation[] = [];
			group.querySelectorAll<HTMLElement>('[data-move]').forEach((el) => {
				// A nested group plays on its own.
				if (el.closest('[data-group]') !== group) return;
				const kind = el.dataset.move ?? '';
				const index = count[kind] ?? 0;
				count[kind] = index + 1;
				const animation = play(el, index, true);
				if (animation) animations.push(animation);
			});
			groups.set(group, animations);
			(isLate ? late : soon).observe(group);
		});
	}

	calm.addEventListener('change', () => calm.matches && stop());
	window.addEventListener('beforeprint', stop);
}
