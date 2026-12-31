<script lang="ts">
	import "@fontsource-variable/libre-baskerville";
	import "@fontsource/fondamento";
	import "./layout.css";
	import logo from "#lib/assets/logo.avif";

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={logo} /></svelte:head>
{@render children()}
