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
		<img src={minus_one_button} alt="Decrement" class="h-[2rem] w-[2rem]" />
	</button>
	<!-- Bind the input value to the 'value' store -->
	<input
		type="number"
		bind:value
		class="h-[3rem] w-[10rem] border-none bg-transparent bg-[url('#lib/assets/input_frame.png')] bg-center bg-no-repeat text-center outline-none"
	/>
	<button onclick={increment}>
		<img src={plus_one_button} alt="Increment" class="h-[2rem] w-[2rem]" />
	</button>
</div>

<style>
	button {
		cursor: pointer;
	}
</style>
