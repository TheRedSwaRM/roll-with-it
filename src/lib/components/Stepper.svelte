<script lang="ts">
	// Define and manage the numeric value using a Svelte store or $state (in Svelte 5)
	import minus_one_button from "#lib/assets/minus_one_button.png";
	import plus_one_button from "#lib/assets/plus_one_button.png";
	export let value = 0;

	const increment = () => {
		value = value + 1;
	};

	const decrement = () => {
		value = value - 1;
	};
</script>

<div class="flex items-center justify-center gap-2">
	<button onclick={decrement}>
		<img src={minus_one_button} alt="Decrement" height="36px" width="36px" />
	</button>
	<!-- Bind the input value to the 'value' store -->
	<input type="number" bind:value />
	<button onclick={increment}>
		<img src={plus_one_button} alt="Increment" height="36px" width="36px" />
	</button>
</div>

<style>
	button {
		cursor: pointer;
	}
	input {
		width: 10rem;
		text-align: center;
		font-size: 1rem;
	}
</style>
