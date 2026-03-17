<script>
    import Dice from "$lib/components/Dice.svelte";
    import Stepper from "$lib/components/Stepper.svelte";

    let count = 2
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<!-- Add choice what kind of dice (standard, mob, hireling) -->

<h1>LET IT RIDE</h1>
<!-- for each number of dice set -->
 <!-- display dice -->
{#each {length: count}}
    <Dice min={0} max={3}/>
{/each}

<!-- Number of dice set here -->
Number of Dice
<Stepper/>

<!-- Minimum value of dice -->
Minimum Dice Value
<Stepper/>

<!-- Maximum value of dice -->
Maximum Dice value
<Stepper/>

<!-- Roll Button here -->
Roll Button Here