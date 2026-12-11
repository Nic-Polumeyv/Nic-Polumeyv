<script lang="ts">
	import * as Card from 'sheer-ui/components/card';
	import { Button } from 'sheer-ui/components/button';
	import { scrollReveal } from 'handful';
	import MailIcon from '@lucide/svelte/icons/mail';
	import PhoneIcon from '@lucide/svelte/icons/phone';
	import MessageCircleIcon from '@lucide/svelte/icons/message-circle';
	import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
	import Entrance from './Entrance.svelte';
	import WalkingBorder from '#lib/components/WalkingBorder.svelte';
	import SchedulingVisual from '#lib/visuals/SchedulingVisual.svelte';
	import WorkflowVisual from '#lib/visuals/WorkflowVisual.svelte';
	import MultiTeamVisual from '#lib/visuals/MultiTeamVisual.svelte';

	const pillars = [
		{
			title: 'Custom Scheduling Systems',
			tagline: "You run your business. We'll run your calendar.",
			details: ['Tailored to your exact workflow', 'Smart booking rules', 'Automated reminders'],
			visual: SchedulingVisual,
			project: {
				name: 'Crescuts',
				url: 'https://crescuts.com',
				note: 'Runs on this: clients book online, professionals run their day from one calendar.',
			},
		},
		{
			title: 'Workflow Automation',
			tagline: "Manual tasks are expensive. Let's kill them.",
			details: ['Automated task assignments', 'Reminders & follow-ups', 'Team coordination'],
			visual: WorkflowVisual,
			project: {
				name: 'Cresends',
				url: 'https://cresends.com',
				note: 'The messaging side: keeping in touch with clients, in real time.',
			},
		},
		{
			title: 'Multi-Team + Multi-Location',
			tagline: 'Coordinate chaos across staff, roles, and locations.',
			details: ['Multi-role management', 'Group class coordination', 'Cross-location sync'],
			visual: MultiTeamVisual,
		},
	];

	const alsoBuilt = [
		{
			title: 'Client Management',
			tagline: 'Less chasing. More serving.',
			details: ['Preference tracking', 'Communication history', 'Follow-ups'],
		},
		{
			title: 'Dashboards & Reporting',
			tagline: "The numbers you care about, nothing you don't.",
			details: ['Live metrics', 'Integrated payroll', 'Revenue analytics'],
		},
		{
			title: 'AI Integration',
			tagline: "You don't need more data. You need better decisions.",
			details: ['Peak time predictions', 'Scheduling suggestions', 'Resource optimization'],
		},
	];

	const studies = [
		{
			name: 'Real Estate',
			kind: 'Major',
			areas: [
				[
					'Mortgage & Lending',
					'Mortgage structures, underwriting, loan products, interest rate mechanics, and the secondary mortgage market.',
				],
				[
					'Valuation & Investment',
					'Commercial appraisal, property analysis, investment underwriting, and real estate financial modeling.',
				],
				['Markets & Development', 'Land use, market dynamics, zoning, and the lifecycle of real estate transactions.'],
			],
		},
		{
			name: 'Finance',
			kind: 'Major',
			areas: [
				[
					'Consumer & Behavioral Finance',
					'Consumer science, decision-making theory, and how individual behavior shapes financial markets.',
				],
				[
					'Institutions & Systems',
					'Financial institutions, banking systems, and the regulatory frameworks that govern capital flow.',
				],
				[
					'Markets & Complexity',
					'Portfolio theory, risk modeling, derivatives, and the interconnected nature of global markets.',
				],
			],
		},
		{
			name: 'Computer Science',
			kind: 'Minor',
			areas: [
				[
					'Systems Architecture',
					'Low-level systems design, operating system concepts, hardware-software interaction, and computational theory.',
				],
				['Theory & Analysis', 'Data structures, algorithms, discrete mathematics, and computational complexity.'],
			],
		},
		{
			name: 'Entrepreneurship',
			kind: 'Certificate',
			areas: [
				[
					'Venture Creation',
					'Opportunity identification, market validation, business model design, and launching from concept to product.',
				],
				[
					'Funding & Capital',
					'Venture capital structuring, deal flow, term sheets, fundraising strategy, and early-stage financing.',
				],
				['Venture Management', 'Scaling operations, team building, financial planning, and sustaining early growth.'],
			],
		},
	];
	let study = $state(0);

	// True while the heading plays its entrance; the rest of the hero waits for it.
	let intro = $state(true);
</script>

<svelte:head>
	<title>Nic Polumeyv</title>
	<meta name="description" content="Nic Polumeyv builds scheduling, client management, and workflow automation for businesses." />
</svelte:head>

<main class="text-foreground">
	<!-- svh, not vh: on a phone vh is the viewport with the browser bars hidden, so a vh hero puts its lower half under them.
	     overflow-x-clip, not hidden: hidden turns the other axis to auto, and a nested scroller is what iOS locks onto. -->
	<!-- Positioned, and nothing between it and the entrance is positioned or transformed: the entrance's canvas fills its
	     nearest positioned ancestor, and that has to be the whole section. -->
	<section
		data-intro={intro ? '' : undefined}
		class="relative min-h-svh flex items-center overflow-x-clip px-4 sm:px-6 md:px-16 lg:px-24 py-16 sm:py-0">
		<div class="w-full max-w-6xl 2xl:max-w-384 mx-auto flex flex-col sm:flex-row items-center text-center sm:text-left gap-8">
			<Entrance bind:intro />
		</div>
	</section>

	<section class="border-t px-4 sm:px-6 md:px-16 lg:px-24 py-20 sm:py-24 md:py-32">
		<div class="max-w-6xl 2xl:max-w-384 mx-auto w-full" {@attach scrollReveal({ y: 40 })}>
			<div class="mb-12 md:mb-16 text-center md:text-left">
				<h2 class="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-2">University of Georgia</h2>
				<p class="text-muted-foreground text-base sm:text-lg">Athens, GA</p>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-[18rem_1fr] gap-3 md:gap-6">
				<div role="radiogroup" aria-label="Program" class="grid grid-cols-2 md:grid-cols-1 content-start gap-2">
				{#each studies as s, i (s.name)}
					<label
						class="flex cursor-pointer flex-col items-start gap-1 p-3 md:p-4 shadow-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring
							{study === i ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-muted'}">
						<input type="radio" name="study" value={i} bind:group={study} class="sr-only" />
						<span class="text-sm font-semibold md:text-lg">{s.name}</span>
						<span class="text-[10px] uppercase tracking-wider md:text-xs {study === i ? 'opacity-70' : 'text-muted-foreground'}">{s.kind}</span>
					</label>
				{/each}
			</div>

			<!-- Every program sits in the same cell and only the chosen one shows, so the card is always as tall as the
			     longest and never moves when another is picked. -->
			<div class="grid bg-card shadow-sm p-5 md:p-8">
				{#each studies as s, i (s.name)}
					<div
						class="col-start-1 row-start-1 space-y-5 transition-opacity duration-300 {study === i ? 'opacity-100' : 'invisible opacity-0'}">
						{#each s.areas as [title, text] (title)}
							<div>
								<p class="mb-1 font-semibold">{title}</p>
								<p class="text-sm text-muted-foreground">{text}</p>
							</div>
						{/each}
					</div>
				{/each}
			</div>
		</div>
		</div>
	</section>

	<section class="border-t px-4 sm:px-6 md:px-16 lg:px-24 py-20 sm:py-24 md:py-32">
		<div class="max-w-6xl 2xl:max-w-384 mx-auto">
			<div class="mb-8 lg:mb-14" {@attach scrollReveal({ y: 40 })}>
				<h2 class="mb-2 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">What I Build</h2>
				<p class="text-sm text-muted-foreground sm:text-base lg:text-lg">Scheduling, client management, and workflow automation for businesses.</p>
			</div>

			<div class="space-y-4 sm:space-y-6 lg:space-y-8">
				{#each pillars as feature (feature.title)}
					<!-- Side by side only from xl: below it half a panel is narrower than the scheduling pair. -->
					<div
						class="grid grid-cols-1 gap-6 bg-card p-4 shadow-sm sm:p-8 xl:grid-cols-2 xl:items-center xl:gap-16 xl:p-12"
						{@attach scrollReveal({ y: 40 })}>
						<div class="min-w-0 xl:order-last">
							<feature.visual />
						</div>

						<div>
							<h3 class="text-lg font-bold tracking-tight sm:text-2xl lg:text-3xl">{feature.title}</h3>
							<p class="mt-1 text-sm text-muted-foreground sm:text-base lg:mt-2 lg:text-lg">{feature.tagline}</p>
							<p class="mt-3 text-xs text-muted-foreground sm:text-sm lg:mt-5">{feature.details.join(' · ')}</p>
							{#if feature.project}
								<p class="mt-4 text-xs text-muted-foreground sm:text-sm lg:mt-6">
									<a
										href={feature.project.url}
										target="_blank"
										rel="noopener"
										class="inline-flex items-center gap-1 font-bold text-foreground underline decoration-1 underline-offset-4 hover:decoration-2">
										{feature.project.name}<ArrowUpRightIcon class="size-3.5" />
									</a>
									{feature.project.note}
								</p>
							{/if}
						</div>
					</div>
				{/each}

				<div class="grid grid-cols-1 gap-6 pt-8 sm:grid-cols-3 sm:gap-8 lg:pt-16" {@attach scrollReveal({ y: 40 })}>
					{#each alsoBuilt as item (item.title)}
						<div>
							<h3 class="text-base font-bold tracking-tight sm:text-lg lg:text-xl">{item.title}</h3>
							<p class="mt-1 text-sm text-muted-foreground">{item.tagline}</p>
							<p class="mt-2 text-xs text-muted-foreground">{item.details.join(' · ')}</p>
						</div>
					{/each}
				</div>

				<p class="pt-8 text-sm text-muted-foreground sm:text-base lg:pt-16 lg:text-lg" {@attach scrollReveal({ y: 40 })}>
					Built for <span class="text-foreground">salons, barbershops, law firms, restaurants, clinics, studios,</span> and anyone else
					who runs on appointments.
				</p>
			</div>
		</div>
	</section>

	<!-- overflow-x-clip: the walker steps past the card's edge, and on a phone that is past the screen's. -->
	<section id="connect" class="border-t grid place-items-center overflow-x-clip px-4 sm:px-6 py-24 md:py-32">
		<WalkingBorder duration={10}>
			<Card.Root class="border-transparent gap-8! py-10! md:py-12! text-center">
				<Card.Header>
					<h2 class="text-2xl leading-none font-semibold md:text-3xl lg:text-4xl">Let's Connect</h2>
				</Card.Header>
				<Card.Content class="flex flex-wrap justify-center gap-3 sm:gap-4">
					<Button href="mailto:nic@polumeyv.com" aria-label="Email" variant="secondary" size="icon" class="size-10! md:size-12!"
						><MailIcon class="size-5 md:size-6" /></Button>
					<Button href="tel:7625249497" aria-label="Call" variant="secondary" size="icon" class="size-10! md:size-12!"
						><PhoneIcon class="size-5 md:size-6" /></Button>
					<Button href="sms:7625249497" aria-label="Text" variant="secondary" size="icon" class="size-10! md:size-12!"
						><MessageCircleIcon class="size-5 md:size-6" /></Button>
					<Button href="https://github.com/Nic-Polumeyv" aria-label="GitHub" variant="secondary" size="icon" class="size-10! md:size-12!">
						<svg class="size-5 md:size-6" viewBox="0 0 24 24" fill="currentColor"
							><path
								d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
					</Button>
					<Button href="https://www.linkedin.com/in/nic-/" aria-label="LinkedIn" variant="secondary" size="icon" class="size-10! md:size-12!">
						<svg class="size-5 md:size-6" viewBox="0 0 24 24" fill="currentColor"
							><path
								d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
					</Button>
				</Card.Content>
			</Card.Root>
		</WalkingBorder>
	</section>
</main>
