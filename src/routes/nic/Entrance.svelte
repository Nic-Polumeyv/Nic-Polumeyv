<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { prefersReducedMotion } from 'svelte/motion';

	/*
	 * /nic's heading and line of roles, and their entrance: each is what is left of something made of glyphs.
	 *
	 * A canvas fills the hero. First a field: a grid of glyphs in the heading's own font, colour and letter pitch,
	 * laid out so that the heading's letters are cells of it. It spreads out from the two cells of "Hi", raggedly, and
	 * then closes back in on them the same way, while they flick faster and then slower until each lands on its
	 * letter. The rest of the heading is then typed after it, each new cell flicking through glyphs before it lands on
	 * its own.
	 *
	 * Then a beam: a line shot across the hero where the roles go. Behind its head it breaks up, cell by cell on the
	 * roles' letter pitch, into a row of glyphs as wide as the hero; that row closes in on the roles, whose cells land
	 * on their letters the way "Hi" did.
	 *
	 * Nothing is drawn over anything: what is left of the field is the word, and what is left of the beam is the line.
	 * Cells are only ever on or off, on one stepped beat. The real <h1> and <p> sit unseen in the same places the
	 * whole time and take over, glyph for glyph, at the end.
	 */

	/** True while the entrance plays; the page holds the rest of the hero back on it. Reduced motion has no entrance. */
	let { intro = $bindable() }: { intro: boolean } = $props();

	const HEADING = "Hi, I'm Nic";
	/** How many of its letters the field leaves behind: "Hi". */
	const STAYS = 2;
	const ROLES = 'Software Engineer • Web Developer • Designer';
	/** What every cell flicks through. The alphabet is in it so that the letters are ordinary members of the field. */
	const GLYPHS = '01·•+*/\\<>=ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

	// The clock, in ms from the first frame. The field is out by EXPAND, starts to go at COLLAPSE and is gone by GONE.
	// "Hi" has landed by LANDED, halfway through that, while it is still surrounded: the word is already standing
	// there when the dark reaches it and is simply what is left. The typing follows a beat after.
	const EXPAND = 1900;
	const COLLAPSE = EXPAND + 350;
	const GONE = COLLAPSE + 2200;
	const LANDED = COLLAPSE + 1100;
	const TYPING = GONE + 230;
	/** The gap between one typed letter starting and the next, and how long each looks for itself before it lands. */
	const KEY = 115;
	const SETTLE = 520;
	// The beam is shot a moment after the heading is complete. Its head crosses the hero in SWEEP, the last of it
	// has broken up into glyphs by BROKEN, and the row has closed in on the roles by CLOSED.
	const BEAM = TYPING + (HEADING.length - 1 - STAYS) * KEY + SETTLE + 200;
	const SWEEP = 380;
	/** The beam's length behind its head, as a share of the hero's width: short, so that the glyphs are at its heels
	 *  and the row strikes across in one motion instead of following a line. */
	const TRAIL = 0.05;
	/** A cell fresh from the beam flickers between a piece of it and a glyph for this long. */
	const BREAKING = 180;
	const BROKEN = BEAM + SWEEP * (1 + TRAIL) + 450;
	const CLOSED = BROKEN + 900;
	/** Both lines stand finished for a moment before the real ones take over. */
	const END = CLOSED + 200;

	/** The beat the glyphs are redrawn on. */
	const BEAT = 90;
	/** A cell of the field changes glyph this often, give or take, and one of the row, which is not there for as long, this often. */
	const idle = () => 400 + Math.random() * 1800;
	const restless = () => 120 + Math.random() * 500;
	/** A cell flickers for this long as it comes on and before it goes, instead of just switching. */
	const STUTTER = 300;
	/** How much of when a cell comes on and goes dark is decided by its distance from what it leaves behind; the rest
	 *  is chance, which is what makes an edge ragged instead of clean. */
	const CLOSING_IN = 0.75;
	/** How hard the spreading out accelerates; 1 would be a steady pace. */
	const GATHERING = 4;
	/** How long a cell of "Hi" looks for its letter, and one of the roles. A cell looking for its letter flicks on
	 *  every beat at first and then slower and slower, down to SLOW, until the next flick is the letter. */
	const SEARCH = 1100;
	const FIND = 600;
	const SLOW = 220;

	const glyph = () => GLYPHS.charAt(Math.random() * GLYPHS.length);

	let heading: HTMLElement | undefined = $state();
	let roles: HTMLElement | undefined = $state();

	const entrance: Attachment<HTMLCanvasElement> = (canvas) => {
		if (prefersReducedMotion.current) return void (intro = false);

		const ctx = canvas.getContext('2d');
		const { clientWidth: width, clientHeight: height } = canvas;
		if (!ctx || !width || !heading || !roles) return;

		const dpr = devicePixelRatio || 1;
		canvas.width = width * dpr;
		canvas.height = height * dpr;
		ctx.scale(dpr, dpr);

		// A line of text as the browser laid it out: where the run starts, how far apart its letters are, and the
		// baseline a line box of that height gives its font. The glyphs are drawn on exactly that grid.
		const origin = canvas.getBoundingClientRect();
		const run = document.createRange();
		const laidOut = (line: HTMLElement, text: string) => {
			const style = getComputedStyle(line);
			const font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
			run.selectNodeContents(line);
			const letters = run.getBoundingClientRect();
			const box = line.getBoundingClientRect();
			ctx.font = font;
			const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } = ctx.measureText(text);
			return {
				font,
				left: letters.left - origin.left,
				top: box.top - origin.top,
				cellW: letters.width / text.length,
				cellH: box.height,
				baseline: (box.height - ascent - descent) / 2 + ascent,
			};
		};

		const row = laidOut(roles, ROLES);
		// The heading second: the context is left on its font, which is what is drawn first.
		const { left, top, cellW, cellH, baseline } = laidOut(heading, HEADING);
		ctx.fillStyle = ctx.shadowColor = getComputedStyle(heading).color;

		// ── The field ──

		const col0 = Math.ceil(left / cellW);
		const row0 = Math.ceil(top / cellH);
		const x0 = left - col0 * cellW;
		const y0 = top - row0 * cellH;
		const cols = Math.ceil((width - x0) / cellW);
		const rows = Math.ceil((height - y0) / cellH);

		// How far a point is from "Hi", and the farthest any corner of the field is.
		const reach = (STAYS * cellW) / 2;
		const away = (x: number, y: number) => Math.hypot(Math.max(0, Math.abs(x - left - reach) - reach), y - top - cellH / 2);
		const farthest = Math.max(away(0, 0), away(width, 0), away(0, height), away(width, height));

		// Every cell but the two of "Hi", nearest first. `near` runs from 0 at the far corner to 1, give or take.
		const cells: { x: number; y: number; near: number; glyph: string; on: number; off: number; next: number }[] = [];
		for (let r = 0; r < rows; r++) {
			for (let c = 0; c < cols; c++) {
				if (r === row0 && c >= col0 && c < col0 + STAYS) continue;
				const x = x0 + c * cellW;
				const y = y0 + r * cellH;
				cells.push({
					x,
					y: y + baseline,
					near: CLOSING_IN * (1 - away(x + cellW / 2, y + cellH / 2) / farthest) + (1 - CLOSING_IN) * Math.random(),
					glyph: glyph(),
					on: 0,
					off: 0,
					next: Math.random() * 2200,
				});
			}
		}
		cells.sort((a, b) => b.near - a.near);

		// Spreading out starts slowly and gathers speed: the share of the cells that are on by a given moment is that
		// moment's share of EXPAND to the power GATHERING, so the field sits as a small patch around "Hi" for a while
		// and then floods the screen. Going dark keeps one pace: its edge closes in on "Hi" at a steady speed, which
		// leaves fewer and fewer cells around the word until it stands alone.
		//
		// Both run in the order of the list, so at any moment the cells that are on are a stretch of it: the loop
		// below stops at the first that is not on yet, and the ones that have gone dark are dropped off its end.
		const far = cells.at(-1)?.near ?? 0;
		const span = (cells[0]?.near ?? 1) - far;
		for (const [i, c] of cells.entries()) {
			c.on = EXPAND * (i / cells.length) ** (1 / GATHERING);
			c.off = COLLAPSE + ((GONE - COLLAPSE) * (c.near - far)) / span;
		}

		// The heading's own cells: "Hi" is there from the start, the rest arrive as they are typed. A space is not one.
		const y = top + baseline;
		const word = Array.from(HEADING, (letter, n) => {
			const from = n < STAYS ? 0 : TYPING + (n - STAYS) * KEY;
			const lands = n < STAYS ? LANDED - Math.random() * STUTTER : from + SETTLE;
			return { letter, x: left + n * cellW, glyph: glyph(), from, searches: n < STAYS ? lands - SEARCH : from, lands, next: from };
		}).filter((c) => c.letter !== ' ');

		// ── The beam ──

		// One row of cells across the whole hero, on the roles' grid. A cell comes on when the beam's tail has passed
		// it. The ones outside the roles go dark towards them at a steady pace, the far ones first, give or take; a
		// space inside them goes whenever; and a letter's cell lands on its letter at a moment of its own.
		const speed = width / SWEEP;
		const before = Math.ceil(row.left / row.cellW);
		const after = Math.ceil((width - row.left) / row.cellW) - ROLES.length;
		const line = Array.from({ length: before + ROLES.length + after }, (_, k) => {
			const n = k - before;
			const x = row.left + n * row.cellW;
			const letter = ROLES[n]?.trim() ?? '';
			const outside = n < 0 ? -n : Math.max(0, n - ROLES.length + 1);
			const lands = letter ? BROKEN + (CLOSED - BROKEN) * (0.3 + 0.7 * Math.random()) : Infinity;
			const near = outside ? CLOSING_IN * (1 - outside / Math.max(before, after)) + (1 - CLOSING_IN) * Math.random() : Math.random();
			return {
				x,
				letter,
				glyph: glyph(),
				on: BEAM + (x + row.cellW) / speed + SWEEP * TRAIL,
				off: letter ? Infinity : BROKEN + (CLOSED - BROKEN) * near,
				lands,
				next: 0,
				/** What it shows until the next beat: a glyph, a piece of the beam it came from, or nothing. */
				shown: '',
				beam: false,
			};
		});
		const middle = row.top + row.cellH / 2;
		const beamed = (from: number, to: number) => ctx.fillRect(from, middle - 1, to - from, 2);

		const start = performance.now();
		let last = -Infinity;
		let frame = requestAnimationFrame(function tick(now) {
			const t = now - start;
			if (t >= END) return void (intro = false);
			const beat = now - last >= BEAT;
			if (beat) last = now;

			if (t < BEAM) {
				if (beat) {
					if (cells.length) {
						ctx.clearRect(0, 0, width, height);
						while (t >= (cells.at(-1)?.off ?? Infinity)) cells.pop();
						for (const c of cells) {
							if (t < c.on) break;
							if (t >= c.next) {
								c.glyph = glyph();
								c.next = t + idle();
							}
							if (Math.min(t - c.on, c.off - t) < STUTTER && Math.random() < 0.5) continue;
							ctx.fillText(c.glyph, c.x, c.y);
						}
					} else {
						// Once the field is gone, only the heading's own line is redrawn.
						ctx.clearRect(left - cellW, top, cellW * (HEADING.length + 2), cellH);
					}
					for (const c of word) {
						if (t < c.from) break;
						if (t < c.lands && t >= c.next) {
							c.glyph = glyph();
							// 0 or less while it is only part of the field, then up to 1 as its landing nears.
							const looked = (t - c.searches) / (c.lands - c.searches);
							c.next = t + (looked > 0 ? SLOW * looked * looked : idle());
						}
						ctx.fillText(t < c.lands ? c.glyph : c.letter, c.x, y);
					}
				}
			} else {
				// The heading stands as it was last drawn; from here only the roles' line is, and on every frame, since
				// the beam moves between beats.
				if (beat) {
					for (const c of line) {
						c.beam = false;
						if (t < c.on || t >= c.off) c.shown = '';
						else if (t >= c.lands) c.shown = c.letter;
						else {
							if (t >= c.next) {
								c.glyph = glyph();
								const looked = (t - (c.lands - FIND)) / FIND;
								c.next = t + (looked > 0 ? SLOW * looked * looked : restless());
							}
							// Fresh from the beam it flickers between a piece of it and a glyph: the beam breaking up.
							const flickers = Math.random() < 0.5;
							c.beam = flickers && t - c.on < BREAKING;
							c.shown = c.beam || (flickers && c.off - t < STUTTER) ? '' : c.glyph;
						}
					}
				}
				ctx.font = row.font;
				ctx.clearRect(0, row.top - 12, width, row.cellH + 24);
				const head = speed * (t - BEAM);
				const tail = Math.max(0, head - width * TRAIL);
				if (tail < width) beamed(tail, Math.min(head, width));
				if (head < width + 16) {
					ctx.shadowBlur = 10 * dpr;
					ctx.beginPath();
					ctx.arc(head, middle, 2.5, 0, 2 * Math.PI);
					ctx.fill();
					ctx.shadowBlur = 0;
				}
				for (const c of line) {
					if (c.beam) beamed(c.x, c.x + row.cellW);
					else if (c.shown) ctx.fillText(c.shown, c.x, row.top + row.baseline);
				}
			}
			frame = requestAnimationFrame(tick);
		});

		return () => cancelAnimationFrame(frame);
	};
</script>

<!-- Each as large as fits one line of its column: a letter of the heading is 0.85em wide with its tracking, one of
     the roles 0.6em. -->
<div class="@container font-mono whitespace-nowrap">
	<h1 bind:this={heading} class="mb-4 font-medium text-[clamp(1.5rem,calc(100cqw/13),3rem)] leading-[1.35] tracking-[0.25em] intro:opacity-0">
		{HEADING}
	</h1>
	<p bind:this={roles} class="mb-4 text-[clamp(0.625rem,calc(100cqw/27),1rem)] intro:opacity-0">{ROLES}</p>
</div>
{#if intro}
	<canvas {@attach entrance} class="pointer-events-none absolute inset-0 size-full" aria-hidden="true"></canvas>
{/if}
