<script lang="ts" module>
	export type Platform = 'bsky' | 'twitter' | 'github' | 'none';

	export type Person = {
		name: string;
		avatar_url: string;
		handle: string;
		platform: Platform;
	};
</script>

<script lang="ts">
	type Props = {
		topics: string[];
		episode_number: number;
		hosts: Person[];
		guests: Person[];
		thumbnail_el?: HTMLDivElement;
	};

	let { topics, episode_number, hosts, guests, thumbnail_el = $bindable() }: Props = $props();

	const platform_colors: Record<Exclude<Platform, 'none'>, string> = {
		bsky: '#0085ff',
		twitter: '#000000',
		github: '#333333'
	};
</script>

<div class="thumbnail" bind:this={thumbnail_el} data-thumbnail>
	<div class="header">
		<h1 class="title">This Week in Svelte</h1>
		<div class="episode-badge">
			<span class="episode-number">{episode_number}</span>
		</div>
	</div>

	<div class="topics">
		{#each topics as topic (topic)}
			<p class="topic">{topic}</p>
		{/each}
	</div>

	<div class="bottom">
		<div class="column">
			<h2 class="section-label">Hosted by</h2>
			<div class="people">
				{#each hosts as host}
					<div class="person">
						{#if host.avatar_url}
							<img class="avatar" src={host.avatar_url} alt={host.name} />
						{:else}
							<svg
								class="avatar"
								viewBox="0 0 60 60"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<circle cx="30" cy="30" r="30" fill="#c4c4c4" />
								<circle cx="30" cy="22" r="10" fill="#fff" />
								<path d="M10 52c0-11.046 8.954-20 20-20s20 8.954 20 20" fill="#fff" />
							</svg>
						{/if}
						<div class="person-info">
							<span class="person-name">{host.name}</span>
							{#if host.platform !== 'none'}
								<span class="person-handle">
									{#if host.platform === 'bsky'}
										<svg
											xmlns="http://www.w3.org/2000/svg"
											viewBox="0 0 600 530"
											class="platform-icon"
											style:color={platform_colors[host.platform]}
										>
											<path
												d="m135.72 44.03c66.496 49.921 138.02 151.14 164.28 205.46 26.262-54.316 97.782-155.54 164.28-205.46 47.98-36.021 125.72-63.892 125.72 24.795 0 17.712-10.155 148.79-16.111 170.07-20.703 73.984-96.144 92.854-163.25 81.433 117.3 19.964 147.14 86.092 82.697 152.22-122.39 125.59-175.91-31.511-189.63-71.766-2.514-7.3797-3.6904-10.832-3.7077-7.8964-0.0174-2.9357-1.1937 0.51669-3.7077 7.8964-13.714 40.255-67.233 197.36-189.63 71.766-64.444-66.128-34.605-132.26 82.697-152.22-67.108 11.421-142.55-7.4491-163.25-81.433-5.9562-21.282-16.111-152.36-16.111-170.07 0-88.687 77.742-60.816 125.72-24.795z"
												fill="currentColor"
											/>
										</svg>
									{:else if host.platform === 'twitter'}
										<svg
											xmlns="http://www.w3.org/2000/svg"
											viewBox="0 0 24 24"
											class="platform-icon"
											style:color={platform_colors[host.platform]}
										>
											<path
												d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
												fill="currentColor"
											/>
										</svg>
									{:else if host.platform === 'github'}
										<svg
											xmlns="http://www.w3.org/2000/svg"
											viewBox="0 0 24 24"
											class="platform-icon"
											style:color={platform_colors[host.platform]}
										>
											<path
												d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
												fill="currentColor"
											/>
										</svg>
									{/if}
									{host.handle}
								</span>
							{/if}
						</div>
					</div>
				{/each}
			</div>
		</div>

		{#if guests.length > 0}
			<div class="column">
				<h2 class="section-label">Guests</h2>
				<div class="people">
					{#each guests as guest}
						<div class="person">
							{#if guest.avatar_url}
								<img class="avatar" src={guest.avatar_url} alt={guest.name} />
							{:else}
								<svg
									class="avatar"
									viewBox="0 0 60 60"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
								>
									<circle cx="30" cy="30" r="30" fill="#c4c4c4" />
									<circle cx="30" cy="22" r="10" fill="#fff" />
									<path d="M10 52c0-11.046 8.954-20 20-20s20 8.954 20 20" fill="#fff" />
								</svg>
							{/if}
							<div class="person-info">
								<span class="person-name">{guest.name}</span>
								{#if guest.platform !== 'none'}
									<span class="person-handle">
										{#if guest.platform === 'bsky'}
											<svg
												xmlns="http://www.w3.org/2000/svg"
												viewBox="0 0 600 530"
												class="platform-icon"
												style:color={platform_colors[guest.platform]}
											>
												<path
													d="m135.72 44.03c66.496 49.921 138.02 151.14 164.28 205.46 26.262-54.316 97.782-155.54 164.28-205.46 47.98-36.021 125.72-63.892 125.72 24.795 0 17.712-10.155 148.79-16.111 170.07-20.703 73.984-96.144 92.854-163.25 81.433 117.3 19.964 147.14 86.092 82.697 152.22-122.39 125.59-175.91-31.511-189.63-71.766-2.514-7.3797-3.6904-10.832-3.7077-7.8964-0.0174-2.9357-1.1937 0.51669-3.7077 7.8964-13.714 40.255-67.233 197.36-189.63 71.766-64.444-66.128-34.605-132.26 82.697-152.22-67.108 11.421-142.55-7.4491-163.25-81.433-5.9562-21.282-16.111-152.36-16.111-170.07 0-88.687 77.742-60.816 125.72-24.795z"
													fill="currentColor"
												/>
											</svg>
										{:else if guest.platform === 'twitter'}
											<svg
												xmlns="http://www.w3.org/2000/svg"
												viewBox="0 0 24 24"
												class="platform-icon"
												style:color={platform_colors[guest.platform]}
											>
												<path
													d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
													fill="currentColor"
												/>
											</svg>
										{:else if guest.platform === 'github'}
											<svg
												xmlns="http://www.w3.org/2000/svg"
												viewBox="0 0 24 24"
												class="platform-icon"
												style:color={platform_colors[guest.platform]}
											>
												<path
													d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
													fill="currentColor"
												/>
											</svg>
										{/if}
										{guest.handle}
									</span>
								{/if}
							</div>
						</div>
					{/each}
				</div>
			</div>
		{/if}
	</div>
</div>

<style>
	.thumbnail {
		width: 100%;
		aspect-ratio: 1280 / 720;
		background-color: #e8f0fe;
		font-family: 'Overpass', sans-serif;
		overflow: hidden;
		position: relative;
		display: flex;
		flex-direction: column;
		padding: 3.125cqi 3.906cqi;
		box-sizing: border-box;
		container-type: inline-size;
	}

	.header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
	}

	.title {
		font-size: 5.625cqi;
		font-weight: 700;
		color: #f04e23;
		margin: 0;
		line-height: 1.1;
	}

	.episode-badge {
		min-width: 7.8125cqi;
		min-height: 7.8125cqi;
		aspect-ratio: 1;
		padding: 0.78125cqi;
		background-color: #f04e23;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		box-sizing: border-box;
	}

	.episode-number {
		color: white;
		font-size: 3.75cqi;
		font-weight: 700;
		line-height: 1;
		text-box: trim-both cap alphabetic;
	}

	.topics {
		margin-block: auto;
	}

	.topic {
		font-size: 4.6875cqi;
		font-weight: 700;
		color: #1a1a2e;
		margin: 0;
		line-height: 1.3;
	}

	.bottom {
		display: flex;
		gap: 4.6875cqi;
		margin-top: auto;
	}

	.column {
		flex: 1;
	}

	.section-label {
		font-size: 1.5625cqi;
		font-weight: 700;
		color: #f04e23;
		text-transform: uppercase;
		font-variant: small-caps;
		letter-spacing: 0.05em;
		margin: 0 0 0.9375cqi 0;
	}

	.people {
		display: flex;
		flex-direction: column;
		gap: 0.78125cqi;
	}

	.person {
		display: flex;
		align-items: center;
		gap: 0.9375cqi;
	}

	.avatar {
		width: 4.6875cqi;
		height: 4.6875cqi;
		border-radius: 50%;
		object-fit: cover;
		flex-shrink: 0;
	}

	.person-info {
		display: flex;
		flex-direction: column;
	}

	.person-name {
		font-size: 2.1875cqi;
		font-weight: 700;
		color: #1a1a2e;
		line-height: 1.2;
	}

	.person-handle {
		font-size: 1.40625cqi;
		color: #555;
		display: flex;
		align-items: center;
		gap: 0.3125cqi;
		line-height: 1.2;
	}

	.platform-icon {
		flex-shrink: 0;
		width: 1.5625cqi;
		height: 1.5625cqi;
	}
</style>
