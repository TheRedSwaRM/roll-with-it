<script lang="ts">
	import Dice from "#lib/components/Dice.svelte";
	import Stepper from "#lib/components/Stepper.svelte";
	import { getDiceRolls, getInitialDiceRolls } from "#lib/utils/dice-handler";

	let count: number = $state(2);
	let min_value: number = $state(0);
	let max_value: number = $state(3);
	let dice_rolls = $state<number[]>([]);

	$effect(() => {
		if (count > dice_rolls.length) {
			dice_rolls = [...dice_rolls, ...getInitialDiceRolls(min_value, count - dice_rolls.length)];
		} else if (count < dice_rolls.length) {
			dice_rolls = dice_rolls.slice(0, count);
		}
	});

	function setStandardDice() {
		count = 2;
		min_value = 1;
		max_value = 6;
	}

	function setBattleDice() {
		count = 2;
		min_value = 0;
		max_value = 3;
	}

	function setMobDie() {
		count = 1;
		min_value = 1;
		max_value = 3;
	}

	function setHirelingDie() {
		count = 1;
		min_value = 1;
		max_value = 6;
	}
</script>

<div class="flex min-h-screen flex-col items-center justify-center p-4">
	<h1 class="text-3xl font-bold">Roll with It</h1>
	<p class="text-center italic">Inspired by Root: A Game of Woodland Might and Right</p>
	<br />

	<div class="flex flex-wrap items-center justify-center gap-2">
		<button
			class="h-[2.5rem] w-[8.5rem] cursor-pointer rounded bg-[url('#lib/assets/nav-button-frame.png')] bg-contain bg-center bg-no-repeat px-4 py-2"
			onclick={setStandardDice}><h1>Standard Dice</h1></button
		>
		<button
			class="h-[2.5rem] w-[8.5rem] cursor-pointer rounded bg-[url('#lib/assets/nav-button-frame.png')] bg-contain bg-center bg-no-repeat px-4 py-2"
			onclick={setBattleDice}><h1>Battle Dice</h1></button
		>
		<button
			class="h-[2.5rem] w-[8.5rem] cursor-pointer rounded bg-[url('#lib/assets/nav-button-frame.png')] bg-contain bg-center bg-no-repeat px-4 py-2"
			onclick={setMobDie}><h1>Mob Die</h1></button
		>
		<button
			class="h-[2.5rem] w-[8.5rem] cursor-pointer rounded bg-[url('#lib/assets/nav-button-frame.png')] bg-contain bg-center bg-no-repeat px-4 py-2"
			onclick={setHirelingDie}><h1>Hireling Die</h1></button
		>
	</div>
	<br />

	<div class="flex flex-wrap items-center justify-center gap-4">

	{#each dice_rolls as roll, i (i)}
		<Dice value={roll} />
	{/each}
	
	</div>
	<br />

	<h1>Number of Dice</h1>
	<Stepper bind:value={count} />
	<br />

	<h1>Minimum Dice Value</h1>
	<Stepper bind:value={min_value} />
	<br />

	<h1>Maximum Dice Value</h1>
	<Stepper bind:value={max_value} />
	<br />

	<!-- Roll Button here -->
	<button
		class="h-[2.5rem] w-[8.5rem] cursor-pointer bg-[url('#lib/assets/reroll-button-frame.png')] bg-contain bg-center bg-no-repeat px-4 py-2 text-lg"
		onclick={() => {
			dice_rolls = getDiceRolls(min_value, max_value, count);
		}}
	><h1>LET IT RIDE</h1></button
	>
</div>

<style>
	:global(body) {
		background-image: url("#lib/assets/background-image.png");
		font-family: "Libre Baskerville", serif;
	}

	h1 {
		font-family: "Fondamento", cursive;
	}
</style>
