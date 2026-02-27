<script lang="ts">
	import Thumbnail, { type Person } from '$lib/components/Thumbnail.svelte';
	import { Persistent } from '$lib/persistent';
	import { toPng } from 'html-to-image';

	let episode_number = new Persistent('twis_episode_number', 1);
	let topics: string[] = $state(['Changelog']);

	let hosts: Person[] = $state([
		{
			name: 'Paolo Ricciuti',
			avatar_url: 'https://ricciuti.me/me.jpg',
			handle: '@paolo.ricciuti.me',
			platform: 'bsky'
		}
	]);
	let guests: Person[] = $state([]);
	let thumbnail_el: HTMLDivElement | undefined = $state();

	function add_topic() {
		topics.push('');
	}

	function remove_topic(index: number) {
		topics.splice(index, 1);
	}

	function add_host() {
		hosts.push({ name: '', avatar_url: '', handle: '', platform: 'bsky' });
	}

	function remove_host(index: number) {
		hosts.splice(index, 1);
	}

	function add_guest() {
		guests.push({ name: '', avatar_url: '', handle: '', platform: 'bsky' });
	}

	function remove_guest(index: number) {
		guests.splice(index, 1);
	}

	async function download_png() {
		if (!thumbnail_el) return;
		thumbnail_el.style.width = '1280px';
		thumbnail_el.style.height = '720px';
		try {
			const data_url = await toPng(thumbnail_el, {
				width: 1280,
				height: 720,
				pixelRatio: 1
			});
			const link = document.createElement('a');
			link.download = `twis-${episode_number.value}.png`;
			link.href = data_url;
			link.click();
		} finally {
			thumbnail_el.style.width = '';
			thumbnail_el.style.height = '';
		}
	}
</script>

<div class="app">
	<div class="sidebar">
		<h1>TWiS Thumbnail Builder</h1>

		<section>
			<label class="field-label" for="episode-number">Episode Number</label>
			<input id="episode-number" type="number" bind:value={episode_number.value} min="1" />
		</section>

		<section>
			<h2>Topics</h2>
			{#each topics, i}
				<div class="input-row">
					<input type="text" bind:value={topics[i]} placeholder="Topic {i + 1}" />
					{#if topics.length > 1}
						<button class="remove-btn" onclick={() => remove_topic(i)} aria-label="Remove topic"
							>✕</button
						>
					{/if}
				</div>
			{/each}
			<button class="add-btn" onclick={add_topic}>+ Add Topic</button>
		</section>

		<section>
			<h2>Hosts</h2>
			{#each hosts, i}
				<div class="person-fields">
					<div class="person-header">
						<span class="person-index">Host {i + 1}</span>
						{#if hosts.length > 1}
							<button class="remove-btn" onclick={() => remove_host(i)} aria-label="Remove host"
								>✕</button
							>
						{/if}
					</div>
					<input type="text" bind:value={hosts[i].name} placeholder="Name" />
					<input type="text" bind:value={hosts[i].avatar_url} placeholder="Avatar URL" />
					<input type="text" bind:value={hosts[i].handle} placeholder="Handle" />
					<select bind:value={hosts[i].platform}>
						<option value="bsky">Bluesky</option>
						<option value="twitter">Twitter/X</option>
						<option value="github">GitHub</option>
						<option value="none">None</option>
					</select>
				</div>
			{/each}
			<button class="add-btn" onclick={add_host}>+ Add Host</button>
		</section>

		<section>
			<h2>Guests</h2>
			{#each guests, i}
				<div class="person-fields">
					<div class="person-header">
						<span class="person-index">Guest {i + 1}</span>
						<button class="remove-btn" onclick={() => remove_guest(i)} aria-label="Remove guest"
							>✕</button
						>
					</div>
					<input type="text" bind:value={guests[i].name} placeholder="Name" />
					<input type="text" bind:value={guests[i].avatar_url} placeholder="Avatar URL" />
					<input type="text" bind:value={guests[i].handle} placeholder="Handle" />
					<select bind:value={guests[i].platform}>
						<option value="bsky">Bluesky</option>
						<option value="twitter">Twitter/X</option>
						<option value="github">GitHub</option>
						<option value="none">None</option>
					</select>
				</div>
			{/each}
			<button class="add-btn" onclick={add_guest}>+ Add Guest</button>
		</section>

		<button class="download-btn" onclick={download_png}>Download PNG</button>
	</div>

	<div class="preview">
		<div class="thumbnail-wrapper">
			<Thumbnail
				episode_number={episode_number.value}
				{topics}
				{hosts}
				{guests}
				bind:thumbnail_el
			/>
		</div>
	</div>
</div>

<style>
	:global(body) {
		margin: 0;
		font-family:
			system-ui,
			-apple-system,
			sans-serif;
		background: #1a1a2e;
		color: #e0e0e0;
	}

	.app {
		display: flex;
		height: 100vh;
		overflow: hidden;
	}

	.sidebar {
		width: 400px;
		flex-shrink: 0;
		padding: 24px;
		overflow-y: auto;
		background: #16213e;
		border-right: 1px solid #2a2a4a;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.sidebar h1 {
		font-size: 20px;
		margin: 0 0 8px 0;
		color: #f04e23;
	}

	.sidebar h2 {
		font-size: 14px;
		margin: 0 0 8px 0;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: #9ca3af;
	}

	section {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.field-label {
		font-size: 14px;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: #9ca3af;
	}

	input {
		padding: 8px 12px;
		border: 1px solid #2a2a4a;
		border-radius: 6px;
		background: #1a1a2e;
		color: #e0e0e0;
		font-size: 14px;
		width: 100%;
		box-sizing: border-box;
	}

	input:focus {
		outline: none;
		border-color: #f04e23;
	}

	input[type='number'] {
		width: 100px;
	}

	select {
		padding: 8px 12px;
		border: 1px solid #2a2a4a;
		border-radius: 6px;
		background: #1a1a2e;
		color: #e0e0e0;
		font-size: 14px;
		width: 100%;
		box-sizing: border-box;
	}

	select:focus {
		outline: none;
		border-color: #f04e23;
	}

	.input-row {
		display: flex;
		gap: 8px;
		align-items: center;
	}

	.input-row input {
		flex: 1;
	}

	.person-fields {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 12px;
		background: #1a1a2e;
		border-radius: 8px;
	}

	.person-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.person-index {
		font-size: 12px;
		font-weight: 600;
		color: #6b7280;
		text-transform: uppercase;
	}

	.remove-btn {
		background: none;
		border: none;
		color: #ef4444;
		cursor: pointer;
		font-size: 16px;
		padding: 2px 6px;
		border-radius: 4px;
		line-height: 1;
	}

	.remove-btn:hover {
		background: rgba(239, 68, 68, 0.15);
	}

	.add-btn {
		padding: 8px 12px;
		background: transparent;
		border: 1px dashed #2a2a4a;
		border-radius: 6px;
		color: #9ca3af;
		cursor: pointer;
		font-size: 13px;
	}

	.add-btn:hover {
		border-color: #f04e23;
		color: #f04e23;
	}

	.download-btn {
		padding: 12px;
		background: #f04e23;
		border: none;
		border-radius: 8px;
		color: white;
		font-size: 15px;
		font-weight: 600;
		cursor: pointer;
		margin-top: 8px;
	}

	.download-btn:hover {
		background: #d9431c;
	}

	.preview {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 24px;
		overflow: hidden;
	}

	.thumbnail-wrapper {
		width: 100%;
		max-height: 100%;
		aspect-ratio: 1280 / 720;
	}
</style>
