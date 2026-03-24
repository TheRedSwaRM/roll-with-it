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

<button on:click={decrement}>-1</button>
<!-- Bind the input value to the 'value' store -->
<input type="number" bind:value={value} />
<button on:click={increment}>+1</button>
