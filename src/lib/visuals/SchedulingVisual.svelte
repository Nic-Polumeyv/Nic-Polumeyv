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
		{ time: '12:00 PM', available: true },
		{ time: '12:30 PM', available: true },
	];
</script>

<div class="grid w-full grid-cols-1 gap-5 sm:grid-cols-[16rem_1fr] sm:gap-8" inert>
	<div>
		<p class="text-xs font-semibold sm:text-sm">January 2026</p>

		<div class="mt-3 grid grid-cols-7 text-center text-[10px] font-medium text-muted-foreground sm:text-xs">
			{#each weekdays as day (day)}
				<div>{day}</div>
			{/each}
		</div>

		<div class="mt-1 grid grid-cols-7 text-center text-xs sm:text-sm">
			{#each calendarDays as day (`${day.currentMonth}-${day.label}`)}
				<div
					class="flex h-7 items-center justify-center sm:h-9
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

	<div>
		<p class="text-xs font-semibold sm:text-sm">Available times</p>
		<p class="mt-0.5 text-[10px] text-muted-foreground sm:text-xs">Thursday, January 15</p>

		<div class="mt-3 grid grid-cols-4 gap-1.5 sm:grid-cols-2 sm:gap-2">
			{#each timeSlots as slot (slot.time)}
				<div class="py-1.5 text-center text-[10px] whitespace-nowrap sm:py-2 sm:text-sm {slot.available ? 'bg-muted' : 'text-muted-foreground line-through opacity-50'}">
					{slot.time}
				</div>
			{/each}
		</div>
	</div>
</div>
