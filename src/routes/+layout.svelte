<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import '@fontsource/overpass/400.css';
	import '@fontsource/overpass/700.css';
	import '@fontsource/overpass/700-italic.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
