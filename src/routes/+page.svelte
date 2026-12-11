<script lang="ts">
	import { getTheme } from 'sheer-ui/components/theme-toggle';

	import * as Card from 'sheer-ui/components/card';
	import * as Item from 'sheer-ui/components/item';
	import { Separator } from 'sheer-ui/components/separator';
	import { Badge } from 'sheer-ui/components/badge';
	import { Button } from 'sheer-ui/components/button';
	import { scrollReveal } from 'handful';
	import MailIcon from '@lucide/svelte/icons/mail';
	import PhoneIcon from '@lucide/svelte/icons/phone';
	import MessageCircleIcon from '@lucide/svelte/icons/message-circle';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import Scale from '@lucide/svelte/icons/scale';
	import Scissors from '@lucide/svelte/icons/scissors';
	import UtensilsCrossed from '@lucide/svelte/icons/utensils-crossed';
	import Car from '@lucide/svelte/icons/car';
	import Heart from '@lucide/svelte/icons/heart';
	import Camera from '@lucide/svelte/icons/camera';
	import Wind from '@lucide/svelte/icons/wind';
	import Coffee from '@lucide/svelte/icons/coffee';
	import Award from '@lucide/svelte/icons/award';
	import Home from '@lucide/svelte/icons/home';
	import Entrance from './Entrance.svelte';
	import WalkingBorder from '#lib/components/WalkingBorder.svelte';
	import ProjectPanel from '#lib/components/ProjectPanel.svelte';
	import SchedulingVisual from '#lib/visuals/SchedulingVisual.svelte';
	import ClientManagementVisual from '#lib/visuals/ClientManagementVisual.svelte';
	import DashboardVisual from '#lib/visuals/DashboardVisual.svelte';
	import WorkflowVisual from '#lib/visuals/WorkflowVisual.svelte';
	import AIVisual from '#lib/visuals/AIVisual.svelte';
	import MultiTeamVisual from '#lib/visuals/MultiTeamVisual.svelte';

	const business = [
		{
			name: 'Hair Salons',
			icon: Scissors,
			description: 'Appointment booking, stylist schedules, and client preferences',
		},
		{ name: 'Law Firms', icon: Scale, description: 'Case management, client intake, and billing automation' },
		{
			name: 'Restaurants',
			icon: UtensilsCrossed,
			description: 'Reservations, waitlist management, and table coordination',
		},
		{ name: 'Auto Services', icon: Car, description: 'Service appointments, vehicle history, and repair tracking' },
		{ name: 'Healthcare', icon: Heart, description: 'Patient scheduling, intake forms, and appointment reminders' },
		{ name: 'Photography', icon: Camera, description: 'Session booking, client galleries, and contract management' },
		{ name: 'Barbershops', icon: Wind, description: 'Walk-ins, appointments, and barber availability' },
		{ name: 'Cafes', icon: Coffee, description: 'Order ahead, catering requests, and loyalty programs' },
		{ name: 'Consulting', icon: Award, description: 'Client meetings, project tracking, and invoicing' },
		{ name: 'Real Estate', icon: Home, description: 'Property showings, client management, and document signing' },
	];

	const features = [
		{
			title: 'Custom Scheduling Systems',
			tagline: "You run your business. We'll run your calendar.",
			details: ['Tailored to your exact workflow', 'Smart booking rules', 'Automated reminders'],
			visual: SchedulingVisual,
		},
		{
			title: 'Automated Client Management',
			tagline: 'Less chasing. More serving.',
			details: ['Smart reminders & follow-ups', 'Client preference tracking', 'Communication history'],
			visual: ClientManagementVisual,
		},
		{
			title: 'Custom Dashboards & Reporting',
			tagline: "The numbers you care about—nothing you don't.",
			details: ['Live performance metrics', 'Integrated payroll', 'Revenue analytics'],
			visual: DashboardVisual,
		},
		{
			title: 'Internal Workflow Automation',
			tagline: "Manual tasks are expensive. Let's kill them.",
			details: ['Automated task assignments', 'Smart inventory tracking', 'Team coordination'],
			visual: WorkflowVisual,
		},
		{
			title: 'AI-Enhanced Recommendations',
			tagline: "You don't need more data—you need better decisions.",
			details: ['Peak time predictions', 'Smart scheduling suggestions', 'Resource optimization'],
			visual: AIVisual,
		},
		{
			title: 'Multi-Team + Multi-Location',
			tagline: 'Coordinate chaos across staff, roles, and locations.',
			details: ['Multi-role management', 'Group class coordination', 'Cross-location sync'],
			visual: MultiTeamVisual,
		},
	] as const;

	const theme = getTheme();
	let isDarkMode = $derived(theme.current !== 'light');

	const projects = [
		{
			title: 'Polumeyv',
			tagline: 'Professional booking platform',
			description:
				'A full-featured booking and management platform for service businesses. Customers can browse services, book appointments, and manage their profiles while professionals get powerful scheduling and client management tools.',
			url: 'https://polumeyv.com',
			imgLight: '/projects/crescuts-light.png',
			imgDark: '/projects/crescuts-dark.png',
			tech: ['SvelteKit', 'TypeScript', 'Tailwind', 'AWS', 'PostgreSQL', 'Stripe'],
		},
		{
			title: 'Cresends',
			tagline: 'Digital messaging service',
			description:
				'A modern messaging platform designed for seamless digital communication. Features real-time messaging, media sharing, and an intuitive interface for connecting people effortlessly.',
			url: 'https://cresends.com',
			imgLight: '/projects/cresends-light.png',
			imgDark: '/projects/cresends-dark.png',
			tech: ['SvelteKit', 'TypeScript', 'Tailwind', 'WebSockets', 'Node.js', 'S3'],
		},
		{
			title: 'MA-21',
			tagline: 'Creative agency website',
			description:
				'A sleek portfolio and agency website showcasing creative work. Built with attention to design detail, smooth animations, and a focus on presenting visual content beautifully.',
			url: 'https://ma-21.com',
			imgLight: '/projects/ma21-light.png',
			imgDark: '/projects/ma21-dark.png',
			tech: ['Svelte', 'GSAP', 'Tailwind', 'Figma'],
		},
	];
	let selectedProject: (typeof projects)[number] | null = $state(null);
	let panelOpen = $state(false);

	// True while the heading plays its entrance; the rest of the hero waits for it.
	let intro = $state(true);

	function openProject(project: (typeof projects)[number]) {
		selectedProject = project;
		panelOpen = true;
	}
</script>

<svelte:head>
	<title>Nic Polumeyv</title>
	<meta name="description" content="Scheduling, client management, and workflow automation for businesses." />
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

	<section class="border-t bg-muted/60 dark:bg-black/40 px-4 sm:px-6 md:px-16 lg:px-24 py-20 sm:py-24 md:py-32">
		<div class="max-w-6xl 2xl:max-w-384 mx-auto w-full" {@attach scrollReveal({ y: 40 })}>
			<div class="flex flex-col items-center md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
				<div class="text-center md:text-left">
					<p class="text-muted-foreground text-xs sm:text-sm uppercase tracking-widest mb-3">01 / Education</p>
					<h2 class="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-2 text-[#BA0C2F]">University of Georgia</h2>
					<p class="text-muted-foreground text-base sm:text-lg">Athens, GA</p>
				</div>
				<img src="/uga-logo.png" alt="University of Georgia" class="h-16 sm:h-20 md:h-24 object-contain brightness-0 dark:invert" />
			</div>

			<Item.Group class="grid! grid-cols-1 2xl:grid-cols-2 gap-6">
				<Item.Root variant="outline" class="items-start!">
					<Item.Content>
						<div class="flex w-fit items-center gap-2 leading-snug font-medium text-xl md:text-2xl!">Real Estate</div>
						<Badge variant="outline">Major</Badge>
						<Item.Description>Property markets, valuation, investment analysis, and mortgage lending.</Item.Description>
					</Item.Content>
					<Separator class="my-0" />
					<div class="flex basis-full justify-between gap-2 flex-col items-start text-sm text-muted-foreground">
						<p>
							<span class="font-medium text-foreground">Mortgage & Lending</span> — Deep expertise in mortgage structures, underwriting, loan
							products, interest rate mechanics, and the secondary mortgage market.
						</p>
						<p>
							<span class="font-medium text-foreground">Valuation & Investment</span> — Commercial appraisal, property analysis, investment underwriting,
							and real estate financial modeling.
						</p>
						<p>
							<span class="font-medium text-foreground">Markets & Development</span> — Land use, market dynamics, zoning, and the lifecycle of
							real estate transactions.
						</p>
					</div>
				</Item.Root>
				<Item.Root variant="outline" class="items-start!">
					<Item.Content>
						<div class="flex w-fit items-center gap-2 leading-snug font-medium text-xl md:text-2xl!">Finance</div>
						<Badge variant="outline">Major</Badge>
						<Item.Description>Financial systems, institutional theory, and the complex dynamics of modern markets.</Item.Description>
					</Item.Content>
					<Separator class="my-0" />
					<div class="flex basis-full justify-between flex-col items-start gap-2 text-sm text-muted-foreground">
						<p>
							<span class="font-medium text-foreground">Consumer & Behavioral Finance</span> — Consumer science, decision-making theory, and how
							individual behavior shapes financial markets.
						</p>
						<p>
							<span class="font-medium text-foreground">Institutions & Systems</span> — The structure and mechanics of financial institutions,
							banking systems, and regulatory frameworks that govern capital flow.
						</p>
						<p>
							<span class="font-medium text-foreground">Markets & Complexity</span> — Portfolio theory, risk modeling, derivatives, and navigating
							the interconnected nature of global financial markets.
						</p>
					</div>
				</Item.Root>
				<Item.Root variant="outline" class="items-start!">
					<Item.Content>
						<div class="flex w-fit items-center gap-2 leading-snug font-medium text-xl md:text-2xl!">Computer Science</div>
						<Badge variant="outline">Minor</Badge>
						<Item.Description>Low-level programming, systems architecture, and foundational computer science theory.</Item.Description>
					</Item.Content>
					<Separator class="my-0" />
					<div class="flex basis-full justify-between flex-col items-start! gap-2 text-sm text-muted-foreground">
						<p>
							<span class="font-medium text-foreground">Systems Architecture</span> — Low-level systems design, operating system concepts, hardware-software
							interaction, and computational theory.
						</p>
						<p>
							<span class="font-medium text-foreground">Theory & Analysis</span> — Data structures, algorithms, discrete mathematics, and computational
							complexity.
						</p>
					</div>
				</Item.Root>
				<Item.Root variant="outline" class="items-start!">
					<Item.Content>
						<div class="flex w-fit items-center gap-2 leading-snug font-medium text-xl md:text-2xl!">Entrepreneurship</div>
						<Badge variant="outline">Certificate</Badge>
						<Item.Description
							>Venture creation, funding strategy, and business operations across the full startup lifecycle.</Item.Description>
					</Item.Content>
					<Separator class="my-0" />
					<div class="flex basis-full justify-between flex-col items-start! gap-2 text-sm text-muted-foreground">
						<p>
							<span class="font-medium text-foreground">Venture Creation</span> — Opportunity identification, market validation, business model
							design, and launching new ventures from concept to product.
						</p>
						<p>
							<span class="font-medium text-foreground">Funding & Capital</span> — Venture capital structuring, deal flow, term sheets, and fundraising
							strategy. Familiarity with angel investing and early-stage financing.
						</p>
						<p>
							<span class="font-medium text-foreground">Venture Management</span> — Scaling operations, team building, financial planning, and
							sustaining growth through the early stages of a business.
						</p>
					</div>
				</Item.Root>
			</Item.Group>
		</div>
	</section>

	<section class="border-t px-4 sm:px-6 md:px-16 lg:px-24 py-20 sm:py-24 md:py-32">
		<div class="max-w-6xl 2xl:max-w-384 mx-auto" {@attach scrollReveal({ y: 40 })}>
			<div class="mb-12 md:mb-16 text-center md:text-left">
				<p class="text-muted-foreground text-xs sm:text-sm uppercase tracking-widest mb-3">02 / Work</p>
				<h2 class="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">Projects</h2>
			</div>

			<div class="space-y-8">
				{#each projects as p, i (p.title)}
					<Card.Root
						class="overflow-hidden py-0! cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all"
						onclick={() => openProject(p)}>
						<div class="grid grid-cols-1 md:grid-cols-2">
							<div class="aspect-video md:aspect-auto">
								<img src={isDarkMode ? p.imgDark : p.imgLight} alt={p.title} class="w-full h-full object-cover object-top" />
							</div>
							<div class="flex flex-col gap-6 py-6">
								<Card.Header>
									<span class="text-muted-foreground font-mono text-sm">0{i + 1}</span>
									<Card.Title class="text-2xl! md:text-3xl!">{p.title}</Card.Title>
									<Card.Description class="text-base!">{p.tagline}</Card.Description>
								</Card.Header>
								<Card.Content class="flex-1">
									<p class="text-muted-foreground leading-relaxed mb-4">{p.description}</p>
									<div class="flex flex-wrap gap-2">
										{#each p.tech as t (t)}
											<Badge variant="outline">{t}</Badge>
										{/each}
									</div>
								</Card.Content>
								<Card.Footer>
									<Button
										href={p.url}
										target="_blank"
										rel="noopener"
										variant="outline"
										class="gap-2!"
										onclick={(e: MouseEvent) => e.stopPropagation()}>
										Visit Site <ArrowRightIcon class="size-4" />
									</Button>
								</Card.Footer>
							</div>
						</div>
					</Card.Root>
				{/each}
			</div>
		</div>
	</section>

	<section class="border-t bg-muted/60 dark:bg-black/40 px-4 sm:px-6 md:px-16 lg:px-24 py-20 sm:py-24 md:py-32">
		<div class="max-w-6xl 2xl:max-w-384 mx-auto">
			<div class="mb-4 md:mb-8 text-center md:text-left" {@attach scrollReveal({ y: 40 })}>
				<p class="text-muted-foreground text-xs sm:text-sm uppercase tracking-widest mb-3">03 / Services</p>
				<h2 class="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-2">What I Build</h2>
				<p class="text-muted-foreground text-base sm:text-lg">Scheduling, client management, and workflow automation for businesses.</p>
			</div>

			<div class="divide-y">
				{#each features as feature (feature.title)}
					<div
						class="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 md:gap-12 lg:gap-20 py-12 md:py-16"
						{@attach scrollReveal({ y: 40 })}>
						<div class="text-center lg:text-left">
							<h3 class="mb-2 text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">{feature.title}</h3>
							<p class="mb-5 text-base text-muted-foreground sm:text-lg">{feature.tagline}</p>
							<ul class="space-y-2">
								{#each feature.details as detail (detail)}
									<li class="text-sm text-muted-foreground">{detail}</li>
								{/each}
							</ul>
						</div>

						<div class="min-w-0">
							<feature.visual />
						</div>
					</div>
				{/each}

				<div class="pt-12 md:pt-16" {@attach scrollReveal({ y: 40 })}>
					<div class="mb-8 text-center lg:text-left">
						<h3 class="mb-2 text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">Built for Every Business</h3>
						<p class="text-base text-muted-foreground sm:text-lg">
							From salons to law firms, we build custom solutions for service businesses of all types.
						</p>
					</div>

					<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3">
						{#each business as b (b.name)}
							{const Icon = b.icon}
							<Item.Root variant="outline" class="p-2! sm:p-3! bg-background">
								<Item.Media>
									<Icon class="size-4 sm:size-5 text-primary" />
								</Item.Media>
								<Item.Content>
									<Item.Title class="text-xs! sm:text-sm!">{b.name}</Item.Title>
								</Item.Content>
							</Item.Root>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</section>

	<section class="border-t flex flex-col items-center gap-10 px-4 sm:px-6 py-20 sm:py-24 md:py-32">
		<p class="text-muted-foreground text-xs sm:text-sm uppercase tracking-widest">04 / Contact</p>
		<WalkingBorder duration={10}>
			<Card.Root class="w-full max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl text-center">
				<Card.Header>
					<Card.Title class="text-2xl! md:text-3xl! lg:text-4xl!">Let's Connect</Card.Title>
					<Card.Description class="text-sm md:text-base">Follow my work, collaborate, or let's build something together</Card.Description>
				</Card.Header>
				<Card.Content class="flex flex-wrap justify-center gap-3 sm:gap-4">
					<Button href="mailto:nic@polumeyv.com" variant="outline" size="icon" class="size-10! md:size-12!"
						><MailIcon class="size-5 md:size-6" /></Button>
					<Button href="tel:7625249497" variant="outline" size="icon" class="size-10! md:size-12!"
						><PhoneIcon class="size-5 md:size-6" /></Button>
					<Button href="sms:7625249497" variant="outline" size="icon" class="size-10! md:size-12!"
						><MessageCircleIcon class="size-5 md:size-6" /></Button>
					<Button href="https://github.com/Nic-Polumeyv" variant="outline" size="icon" class="size-10! md:size-12!">
						<svg class="size-5 md:size-6" viewBox="0 0 24 24" fill="currentColor"
							><path
								d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>
					</Button>
					<Button href="https://www.linkedin.com/in/nic-/" variant="outline" size="icon" class="size-10! md:size-12!">
						<svg class="size-5 md:size-6" viewBox="0 0 24 24" fill="currentColor"
							><path
								d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
					</Button>
				</Card.Content>
			</Card.Root>
		</WalkingBorder>
	</section>

	<ProjectPanel project={selectedProject} bind:open={panelOpen} />
</main>
