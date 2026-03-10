<script>
    function getDiceRoll(min, max) {
        return Math.floor(Math.random() * (max - min + 1) + min);
        }
</script>

<h2>DICE #1: {getDiceRoll(0, 3)}</h2>

<h2>DICE #2: {getDiceRoll(0, 3)}</h2>