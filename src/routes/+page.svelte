<script>
    import Dice from "$lib/components/Dice.svelte";
    import Stepper from "$lib/components/Stepper.svelte";

    let count = 2;
    let min_value = 0;
    let max_value = 3;
    let reroll = {};

    function rerollDice(){
        reroll = {};
    }

    function setStandardDice(){
        count = 2;
        min_value = 1;
        max_value = 6;
    }

    function setBattleDice(){
        count = 2;
        min_value = 0;
        max_value = 3;
    }

    function setMobDie(){
        count = 1;
        min_value = 1;
        max_value = 3;
    }

    function setHirelingDie(){
        count = 1;
        min_value = 1;
        max_value = 6;
    }

</script>

<!-- Add choice what kind of dice (standard, mob, hireling) -->
<p>Welcome to Roll With It</p>

<p>A Dice App built for playing Root: A Game of Woodland Might and Right</p><br>

<button on:click={setStandardDice}>Standard Dice</button>
<button on:click={setBattleDice}>Battle Dice</button>
<button on:click={setMobDie}>Mob Die</button>
<button on:click={setHirelingDie}>Hireling Die</button>

<br><br>
{#key reroll}
{#each {length: count}}
    <Dice min={min_value} max={max_value}/>
{/each}
{/key}
<br>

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
<button on:click={rerollDice}>LET IT RIDE</button>