<script lang="ts">
	type TimeSlot = {
		time: string;
		available: boolean;
	};

	type CalendarDay = {
		label: string;
		currentMonth: boolean;
		selected?: boolean;
	};

	const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

	const calendarDays: CalendarDay[] = [
		{ label: '28', currentMonth: false },
		{ label: '29', currentMonth: false },
		{ label: '30', currentMonth: false },
		{ label: '31', currentMonth: false },
		{ label: '1', currentMonth: true },
		{ label: '2', currentMonth: true },
		{ label: '3', currentMonth: true },
		{ label: '4', currentMonth: true },
		{ label: '5', currentMonth: true },
		{ label: '6', currentMonth: true },
		{ label: '7', currentMonth: true },
		{ label: '8', currentMonth: true },
		{ label: '9', currentMonth: true },
		{ label: '10', currentMonth: true },
		{ label: '11', currentMonth: true },
		{ label: '12', currentMonth: true },
		{ label: '13', currentMonth: true },
		{ label: '14', currentMonth: true },
		{ label: '15', currentMonth: true, selected: true },
		{ label: '16', currentMonth: true },
		{ label: '17', currentMonth: true },
		{ label: '18', currentMonth: true },
		{ label: '19', currentMonth: true },
		{ label: '20', currentMonth: true },
		{ label: '21', currentMonth: true },
		{ label: '22', currentMonth: true },
		{ label: '23', currentMonth: true },
		{ label: '24', currentMonth: true },
		{ label: '25', currentMonth: true },
		{ label: '26', currentMonth: true },
		{ label: '27', currentMonth: true },
		{ label: '28', currentMonth: true },
		{ label: '29', currentMonth: true },
		{ label: '30', currentMonth: true },
		{ label: '31', currentMonth: true },
	];

	const timeSlots: TimeSlot[] = [
		{ time: '9:00 AM', available: true },
		{ time: '9:30 AM', available: true },
		{ time: '10:00 AM', available: false },
		{ time: '10:30 AM', available: true },
		{ time: '11:00 AM', available: true },
		{ time: '11:30 AM', available: false },
	];
</script>

<!-- Sized by its cells, not the space it gets, so the pair stays side by side and compact; it needs about 290px. -->
<div class="mx-auto flex w-fit gap-2 sm:gap-4" inert>
	<div class="border p-2.5 sm:p-4">
		<p class="text-xs font-semibold sm:text-sm">January 2026</p>

		<div class="mt-3 grid grid-cols-[repeat(7,--spacing(6))] text-center text-[10px] font-medium text-muted-foreground sm:grid-cols-[repeat(7,--spacing(9))] sm:text-xs">
			{#each weekdays as day (day)}
				<div>{day}</div>
			{/each}
		</div>

		<div class="mt-1 grid grid-cols-[repeat(7,--spacing(6))] text-center text-[11px] sm:grid-cols-[repeat(7,--spacing(9))] sm:text-sm">
			{#each calendarDays as day (`${day.currentMonth}-${day.label}`)}
				<div
					class="flex h-6 items-center justify-center sm:h-9
						{day.selected
							? 'bg-primary text-primary-foreground'
							: day.currentMonth
								? 'text-foreground'
								: 'text-muted-foreground/40'}">
					{day.label}
				</div>
			{/each}
		</div>
	</div>

	<div class="border p-2.5 sm:p-4">
		<p class="text-xs font-semibold whitespace-nowrap sm:text-sm">Open times</p>
		<p class="mt-0.5 text-[10px] text-muted-foreground sm:text-xs">Thu, Jan 15</p>

		<div class="mt-3 grid gap-1">
			{#each timeSlots as slot (slot.time)}
				<div class="px-2 py-1 text-center text-[10px] whitespace-nowrap sm:px-4 sm:text-sm {slot.available ? 'bg-muted' : 'text-muted-foreground opacity-50'}">
					{slot.time}
				</div>
			{/each}
		</div>
	</div>
</div>
