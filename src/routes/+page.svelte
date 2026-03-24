<script>
    import Dice from "$lib/components/Dice.svelte";
    import Stepper from "$lib/components/Stepper.svelte";

    let count = 2;
    let min_value = 0;
    let max_value = 3;
    let reroll = {};

    function rerollComponent() {
        reroll = {};
    }
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<!-- Add choice what kind of dice (standard, mob, hireling) -->
{#key reroll}
{#each {length: count}}
    <Dice min={min_value} max={max_value}/>
{/each}
{/key}

<!-- Number of dice set here -->
Number of Dice
<Stepper bind:value={count} />
<br>

Minimum Dice Value
<Stepper bind:value={min_value} />
<br>

Maximum Dice value
<Stepper bind:value={max_value} />
<br>

<!-- Roll Button here -->
<button on:click={rerollComponent}>LET IT RIDE</button>