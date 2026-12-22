<script lang="ts">
	// Define and manage the numeric value using a Svelte store or $state (in Svelte 5)
	export let value = 0;

	const increment = () => {
		value = value + 1;
	};

	const decrement = () => {
		value = value - 1;
	};
</script>

<div>
	<button onclick={decrement}>-1</button>
	<!-- Bind the input value to the 'value' store -->
	<input type="number" bind:value />
	<button onclick={increment}>+1</button>
</div>

<style>
	button {
		padding: 0.5rem;
		cursor: pointer;
	}
	input {
		width: 10rem;
		text-align: center;
		font-size: 1rem;
	}
</style>
