<script>
	let { value, rolling = false } = $props();
</script>

<div class:rolling>
	<h1
		class="flex h-[6rem] w-[6rem] items-center justify-center bg-[url('#lib/assets/dice.avif')] bg-contain bg-center bg-no-repeat font-['Fondamento'] text-3xl font-bold"
	>
		{value}
	</h1>
</div>

<style>
	.rolling {
		animation: shake 250ms forwards;
	}

	@keyframes shake {
		0% {
			transform: rotate(330deg);
			animation-timing-function: ease-out;
		}
		32% {
			transform: rotate(372deg);
			animation-timing-function: ease-in-out;
		}
		58% {
			transform: rotate(340deg);
			animation-timing-function: ease-in-out;
		}
		80% {
			transform: rotate(363deg);
			animation-timing-function: ease-in-out;
		}
		100% {
			transform: rotate(360deg);
		}
	}
</style>
