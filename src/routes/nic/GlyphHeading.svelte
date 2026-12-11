<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { prefersReducedMotion } from 'svelte/motion';

	/*
	 * /nic's heading and its entrance: the heading is what is left of a field of flickering glyphs.
	 *
	 * A canvas fills the hero with a grid of glyphs in the heading's own font, colour and letter pitch, laid out so
	 * that the heading's letters are cells of it. The field spreads out from the two cells of "Hi", raggedly, and then
	 * closes back in on them the same way, while they flick faster and then slower until each lands on its letter.
	 * Nothing is drawn over the field: what is left of it is that word. The rest of the heading is then typed after
	 * it, each new cell flicking through glyphs before it lands on its own. Cells are only ever on or off, on one
	 * stepped beat. The real <h1> sits unseen in the same place the whole time and takes over, glyph for glyph, at
	 * the end.
	 */

	/** True while the entrance plays; the page holds the rest of the hero back on it. Reduced motion has no entrance. */
	let { intro = $bindable() }: { intro: boolean } = $props();

	const HEADING = "Hi, I'm Nic";
	/** How many of its letters the field leaves behind: "Hi". */
	const STAYS = 2;
	/** What every cell flicks through. The alphabet is in it so that the heading's letters are ordinary members of the field. */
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
	/** The finished heading stands for a moment before the <h1> takes over. */
	const END = TYPING + (HEADING.length - 1 - STAYS) * KEY + SETTLE + 200;

	/** The beat the field is redrawn on. */
	const BEAT = 90;
	/** A cell of the field changes glyph this often, give or take. */
	const idle = () => 400 + Math.random() * 1800;
	/** A cell flickers for this long as it comes on and before it goes, instead of just switching. */
	const STUTTER = 300;
	/** How much of when a cell comes on and goes dark is decided by its distance from "Hi"; the rest is chance, which
	 *  is what makes the field's edge ragged instead of clean. */
	const CLOSING_IN = 0.75;
	/** How hard the spreading out accelerates; 1 would be a steady pace. */
	const GATHERING = 4;
	/** How long "Hi" looks for its letters. A cell looking for its letter flicks on every beat at first and then
	 *  slower and slower, down to SLOW, until the next flick is the letter. */
	const SEARCH = 1100;
	const SLOW = 220;

	const glyph = () => GLYPHS.charAt(Math.random() * GLYPHS.length);

	let heading: HTMLElement | undefined = $state();

	const field: Attachment<HTMLCanvasElement> = (canvas) => {
		if (prefersReducedMotion.current) return void (intro = false);

		const ctx = canvas.getContext('2d');
		const { clientWidth: width, clientHeight: height } = canvas;
		if (!ctx || !width || !heading) return;

		const dpr = devicePixelRatio || 1;
		canvas.width = width * dpr;
		canvas.height = height * dpr;
		ctx.scale(dpr, dpr);

		const style = getComputedStyle(heading);
		ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
		ctx.fillStyle = style.color;

		// The heading's letters as the browser laid them out: where the run starts, how far apart they are, and the
		// baseline a line box of this height gives this font. The field is drawn on exactly that grid.
		const run = document.createRange();
		run.selectNodeContents(heading);
		const origin = canvas.getBoundingClientRect();
		const letters = run.getBoundingClientRect();
		const line = heading.getBoundingClientRect();
		const left = letters.left - origin.left;
		const top = line.top - origin.top;
		const cellW = letters.width / HEADING.length;
		const cellH = line.height;
		const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } = ctx.measureText(HEADING);
		const baseline = (cellH - ascent - descent) / 2 + ascent;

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
		for (let row = 0; row < rows; row++) {
			for (let col = 0; col < cols; col++) {
				if (row === row0 && col >= col0 && col < col0 + STAYS) continue;
				const x = x0 + col * cellW;
				const y = y0 + row * cellH;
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

		const start = performance.now();
		let last = -Infinity;
		let frame = requestAnimationFrame(function tick(now) {
			const t = now - start;
			if (t >= END) return void (intro = false);
			if (now - last >= BEAT) {
				last = now;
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
					ctx.clearRect(left - cellW, top, letters.width + 2 * cellW, cellH);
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
			frame = requestAnimationFrame(tick);
		});

		return () => cancelAnimationFrame(frame);
	};
</script>

<!-- As large as fits one line of its column: each letter is 0.85em wide with its tracking. -->
<div class="@container">
	<h1
		bind:this={heading}
		class={[
			'mb-4 font-mono font-medium text-[clamp(1.5rem,calc(100cqw/13),3rem)] leading-[1.35] tracking-[0.25em] whitespace-nowrap',
			intro && 'opacity-0 motion-reduce:opacity-100',
		]}>
		{HEADING}
	</h1>
</div>
{#if intro}
	<canvas {@attach field} class="pointer-events-none absolute inset-0 size-full" aria-hidden="true"></canvas>
{/if}
