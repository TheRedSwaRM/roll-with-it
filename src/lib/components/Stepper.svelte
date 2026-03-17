<script lang="ts">
  import { writable } from 'svelte/store';
  // Define and manage the numeric value using a Svelte store or $state (in Svelte 5)
  let value = writable(0);

  const increment = () => {
    value.update(n => n + 1);
  };

  const decrement = () => {
    value.update(n => n - 1);
  };
</script>

<button on:click={decrement}>-1</button>
<!-- Bind the input value to the 'value' store -->
<input type="number" bind:value={$value} />
<button on:click={increment}>+1</button>

<style>
  /* Add some basic styling */
  button { margin: 5px; }
  input { width: 60px; text-align: center; }
</style>
