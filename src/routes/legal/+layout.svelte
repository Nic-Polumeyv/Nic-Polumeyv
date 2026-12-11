<script lang="ts">
import { Button } from 'sheer-ui/components/button';
import ArrowLeft from '@lucide/svelte/icons/arrow-left';
import { page } from '$app/state';
import { resolve } from '$app/paths';
let { children } = $props();
</script>

<!-- Item clamps descriptions to two lines; under /legal they are the policy text and have to be read whole. -->
<div class="**:data-[slot=item-description]:line-clamp-none **:data-[slot=item-title]:shrink-0">
	{#if !(page.url.pathname === '/legal' || page.url.pathname === '/legal/')}
		<div class="w-full pt-8 pb-8 md:pt-12 md:pb-12 lg:pt-16 lg:pb-16 xl:pt-20 xl:pb-20">
			<Button variant="ghost" href={resolve('legal')} class="mb-6 lg:mb-8 inline-flex items-center gap-1!">
				<ArrowLeft />
				Back to Legal
			</Button>
			<article class="p-4 md:p-8 lg:p-10 xl:p-12">
				{@render children()}
			</article>
		</div>
	{:else}
		{@render children()}
	{/if}
</div>
