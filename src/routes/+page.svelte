<script>
	import Dice from "#lib/components/Dice.svelte";
	import Stepper from "#lib/components/Stepper.svelte";

	let count = 2;
	let min_value = 0;
	let max_value = 3;
	let reroll = {};

	function rerollDice() {
		reroll = {};
	}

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

<div class="flex min-h-screen flex-col items-center justify-center py-4">
	<h1 class="text-3xl font-bold">Roll with It</h1>
	<p class="italic">Inspired by Root: A Game of Woodland Might and Right</p>
	<br />

	<div class="flex flex-row items-center justify-center gap-4">
		<button
			class="rounded bg-gray-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
			onclick={setStandardDice}><h1>Standard Dice</h1></button
		>
		<button
			class="rounded bg-gray-500 px-4 py-2 font-bold text-white hover:bg-green-700"
			onclick={setBattleDice}><h1>Battle Dice</h1></button
		>
		<button
			class="rounded bg-gray-500 px-4 py-2 font-bold text-white hover:bg-yellow-700"
			onclick={setMobDie}><h1>Mob Die</h1></button
		>
		<button
			class="rounded bg-gray-500 px-4 py-2 font-bold text-white hover:bg-purple-700"
			onclick={setHirelingDie}><h1>Hireling Die</h1></button
		>
	</div>
	<br />

	<div class="flex flex-row items-center justify-center gap-4">
		{#key reroll}
			{#each { length: count }}
				<Dice min={min_value} max={max_value} />
			{/each}
		{/key}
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
		class="rounded bg-green-500 px-4 py-2 font-bold text-white hover:bg-green-700"
		onclick={rerollDice}><h1>LET IT RIDE</h1></button
	>
</div>

<style>
	:global(body) {
		background-image: url("#lib/assets/background_image.png");
	}

	h1 {
		font-family: "Fondamento", cursive;
	}

	p {
		font-family: "Libre Baskerville", serif;
	}

	button {
		cursor: pointer;
	}

</style>
