<script lang="ts">
	import Dice from "#lib/components/Dice.svelte";
	import Stepper from "#lib/components/Stepper.svelte";
	import { DiceState, PRESETS } from "#lib/models/dice";
	const dice = new DiceState();
</script>

<div class="flex min-h-screen flex-col items-center justify-center p-4">
	<h1 class="font-['Fondamento'] text-3xl font-bold">Roll with It</h1>
	<p class="text-center italic">Inspired by Root: A Game of Woodland Might and Right</p>
	<br />

	<div class="flex flex-wrap items-center justify-center gap-2">
		{#each PRESETS as preset (preset.label)}
			<button
				class="h-[2.5rem] w-[8.5rem] cursor-pointer rounded bg-[url('#lib/assets/nav-button-frame.png')] bg-contain bg-center bg-no-repeat px-4 py-2"
				onclick={() => dice.applyPreset(preset)}><h1>{preset.label}</h1></button
			>
		{/each}
	</div>
	<br />

	<div class="flex flex-wrap items-center justify-center gap-4">
		{#each dice.rolls as roll, i (i)}
			<Dice value={roll} rolling={dice.rolling} />
		{/each}
	</div>
	<br />

	<button
		class="h-[2.5rem] w-[8.5rem] cursor-pointer bg-[url('#lib/assets/reroll-button-frame.png')] bg-contain bg-center bg-no-repeat px-4 py-2 font-['Fondamento'] text-lg font-bold"
		onclick={() => {
			dice.roll();
		}}
		>LET IT RIDE
	</button>
	<br />

	<Stepper bind:value={dice.count} label="Number of Dice" />
	<br />

	<Stepper bind:value={dice.min} label="Minimum Dice Value" />
	<br />

	<Stepper bind:value={dice.max} label="Maximum Dice Value" />
	<br />
</div>

<style>
	:global(body) {
		background-image: url("#lib/assets/background-image.png");
		font-family: "Libre Baskerville", serif;
	}
</style>
