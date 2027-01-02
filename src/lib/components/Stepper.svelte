<script lang="ts">
	import minus_one_button from "#lib/assets/minus-one-button.avif";
	import plus_one_button from "#lib/assets/plus-one-button.avif";
	
	let { value, label, min, max, disabled = false, onchange } = $props();

	function commit(event) {
		onchange(event.currentTarget.valueAsNumber);
		event.currentTarget.value = String(value);
	}
</script>

<h1 class="font-['Fondamento'] text-lg">{label}</h1>
<div class="flex items-center justify-center gap-2">
	<button onclick={() => onchange(value - 1)} disabled={disabled || value <= min}>
		<img src={minus_one_button} alt="Decrement" class="h-[2rem] w-[2rem]" />
	</button>
	<input 
		type="number"
		{value}
		{min}
		{max}
		{disabled}
		step="1"
		class="h-[3rem] w-[10rem] border-none bg-transparent bg-[url('#lib/assets/input-frame.avif')] bg-contain bg-center bg-no-repeat text-center outline-none"
		aria-label={label}
		onchange={commit}
	/>
	<button onclick={() => onchange(value + 1)} disabled={disabled || value >= max}>
		<img src={plus_one_button} alt="Increment" class="h-[2rem] w-[2rem]" />
	</button>
</div>

<style>
	button {
		cursor: pointer;
	}
</style>
