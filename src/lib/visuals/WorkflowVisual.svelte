<script lang="ts">
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import UserPlus from '@lucide/svelte/icons/user-plus';
	import Mail from '@lucide/svelte/icons/mail';
	import CalendarCheck from '@lucide/svelte/icons/calendar-check';
	import Check from '@lucide/svelte/icons/check';
	import MessageSquare from '@lucide/svelte/icons/message-square';
	import Bell from '@lucide/svelte/icons/bell';

	// The trigger fires, then each action once the line into it has filled; the email also sets off a second chain
	// that runs alongside the first. A beat on the finished run, then over again.
	const frames = [-1, 0, 1, 2, 3, 3, 3];
	let frame = $state(0);
	let step = $derived(prefersReducedMotion.current ? 3 : frames[frame]!);

	onMount(() => {
		const id = setInterval(() => (frame = (frame + 1) % frames.length), 900);
		return () => clearInterval(id);
	});
</script>

<!-- Only switching on is animated, so the reset lands at once. -->
{#snippet node(Icon: typeof Mail, at: number)}
	<div
		class="grid size-10 shrink-0 place-items-center sm:size-14
			{step >= at ? `bg-primary text-primary-foreground transition-colors duration-300 ${at > 0 ? 'delay-700' : ''}` : 'bg-muted text-muted-foreground'}">
		<Icon class="size-4 sm:size-5" />
	</div>
{/snippet}

{#snippet line(at: number, down = false)}
	<div class="relative bg-muted-foreground/20 {down ? 'mx-auto h-6 w-0.5 sm:h-12' : 'h-0.5 w-6 sm:w-12'}">
		<div
			class="absolute inset-0 bg-primary {down ? 'origin-top' : 'origin-left'}
				{step >= at ? `${down ? 'scale-y-100' : 'scale-x-100'} transition-transform duration-700 ease-linear` : down ? 'scale-y-0' : 'scale-x-0'}">
		</div>
	</div>
{/snippet}

<!-- Connectors are the same length across and down, so the branch sits on the same grid as the main row. -->
<div class="mx-auto grid w-fit grid-cols-[repeat(7,auto)] items-center py-2 sm:py-6" inert>
	{@render node(UserPlus, 0)}
	{@render line(1)}
	{@render node(Mail, 1)}
	{@render line(2)}
	{@render node(CalendarCheck, 2)}
	{@render line(3)}
	{@render node(Check, 3)}

	<div class="col-start-3">{@render line(2, true)}</div>
	<div class="col-start-3">{@render node(MessageSquare, 2)}</div>
	{@render line(3)}
	{@render node(Bell, 3)}
</div>
