<script lang="ts">
	import type { Attachment } from 'svelte/attachments';
	import { prefersReducedMotion } from 'svelte/motion';

	const days = ['M', 'T', 'W', 'T', 'F', 'S'];
	// How busy each afternoon block has been, 0 to 3, by row (block) then column (day); the last two rows are 3–7 PM.
	const load = [
		[0, 1, 0, 1, 2, 2],
		[1, 0, 1, 1, 2, 1],
		[1, 1, 2, 2, 3, 1],
		[0, 1, 1, 1, 3, 0],
	];
	const shade = [0.12, 0.3, 0.5, 0.7];
	const peak = (row: number, day: number) => day === 4 && row >= 2;
	const answer = 'Add a second shift: Fridays 3–7 PM';

	// One pass, in ms, once the card is half on screen: a scan reads the week a column at a time, the peak it predicts
	// turns solid, and the suggestion types itself out. Then it stays.
	const perColumn = 300;
	const scanned = days.length * perColumn;
	const predict = scanned + 300;
	const typing = predict + 400;
	const perChar = 40;
	const end = typing + answer.length * perChar;

	let t = $state(-1);
	let now = $derived(prefersReducedMotion.current ? Infinity : t);
	let typed = $derived(answer.slice(0, Math.max(0, Math.floor((now - typing) / perChar))));

	const play: Attachment<HTMLElement> = (node) => {
		let frame = 0;
		const io = new IntersectionObserver(
			([entry]) => {
				if (!entry?.isIntersecting) return;
				io.disconnect();
				const start = performance.now();
				const tick = (ms: number) => {
					t = ms - start;
					if (t < end) frame = requestAnimationFrame(tick);
				};
				frame = requestAnimationFrame(tick);
			},
			{ threshold: 0.5 },
		);
		io.observe(node);
		return () => {
			io.disconnect();
			cancelAnimationFrame(frame);
		};
	};
</script>

<div class="mx-auto w-fit bg-card shadow-sm p-5" inert {@attach play}>
	<div class="grid grid-cols-[repeat(6,1.5rem)] gap-1 text-center text-[10px] text-muted-foreground">
		{#each days as day, d (d)}
			<span>{day}</span>
		{/each}
	</div>

	<div class="relative mt-2 grid grid-cols-[repeat(6,1.5rem)] gap-1">
		{#each load as row, r (r)}
			{#each row as level, d (d)}
				<div class="relative size-6 bg-muted">
					<div
						class="absolute inset-0 bg-foreground transition-opacity duration-300"
						style:opacity={peak(r, d) && now >= predict ? 1 : now >= d * perColumn ? shade[level] : 0}>
					</div>
				</div>
			{/each}
		{/each}
		<div
			class="absolute inset-y-0 w-px bg-foreground transition-opacity duration-300 {now >= 0 && now < scanned ? 'opacity-100' : 'opacity-0'}"
			style:left="{Math.min(Math.max(now, 0) / scanned, 1) * 100}%">
		</div>
	</div>

	<p class="mt-4 min-h-[2lh] max-w-[10.5rem] text-xs">
		{typed}{#if now >= typing}<span class="ml-px inline-block h-[1em] w-[0.55em] translate-y-[0.15em] bg-foreground animate-pulse"></span>{/if}
	</p>
</div>
