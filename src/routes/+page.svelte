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

<h1 class="text-3xl font-bold mb-4">Roll with It</h1>
<p>A Dice App built for playing Root: A Game of Woodland Might and Right</p>
<br />

<button onclick={setStandardDice}><h1>Standard Dice</h1></button>
<button onclick={setBattleDice}><h1>Battle Dice</h1></button>
<button onclick={setMobDie}><h1>Mob Die</h1></button>
<button onclick={setHirelingDie}><h1>Hireling Die</h1></button>

<br /><br />
{#key reroll}
	{#each { length: count }}
		<Dice min={min_value} max={max_value} />
	{/each}
{/key}
<br />

<!-- Number of dice set here -->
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
<button onclick={rerollDice}><h1>LET IT RIDE</h1></button>

<style>
	h1 {
		font-family: "Fondamento", cursive;
	}

	p {
		font-family: "Libre Baskerville", serif;
	}
</style>
