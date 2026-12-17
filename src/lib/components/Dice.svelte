<script>
    let { min = 1, max = 3} = $props();

    function getDiceRoll(min, max) {
        return Math.floor(Math.random() * (max - min + 1) + min);
        }

    let dice_roll = $derived(getDiceRoll(min, max));
</script>

<h2>DICE: {dice_roll}</h2>