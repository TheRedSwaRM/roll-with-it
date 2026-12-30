<script lang="ts">
<<<<<<< HEAD
	// Define and manage the numeric value using a Svelte store or $state (in Svelte 5)
=======
>>>>>>> c83b3292f3208f88fc553f04979fcd75d0bae034
	import minus_one_button from "#lib/assets/minus-one-button.png";
	import plus_one_button from "#lib/assets/plus-one-button.png";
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

	<input
		type="number"
		bind:value
<<<<<<< HEAD
		class="h-[3rem] w-[10rem] border-none bg-transparent bg-[url('#lib/assets/input-frame.png')] bg-center bg-no-repeat text-center outline-none"
=======
		class="h-[3rem] w-[10rem] border-none bg-transparent bg-[url('#lib/assets/input-frame.png')] bg-contain bg-center bg-no-repeat text-center outline-none"
>>>>>>> c83b3292f3208f88fc553f04979fcd75d0bae034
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
