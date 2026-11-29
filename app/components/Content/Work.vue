<script setup>
	const props = defineProps({
		entries: {
			default: null,
			type: Array,
		},
	});

	const { openWork, isWorkOpen } = useModal();

	const projectsPerRow = 2;

	const rows = computed(() => {
		if (!props.entries?.length) return [];

		const chunks = [];

		for (let index = 0; index < props.entries.length; index += projectsPerRow) {
			chunks.push(props.entries.slice(index, index + projectsPerRow));
		}

		return chunks;
	});

	const rootRef = ref(null);
	let workAnimation = null;
	let rootEl = null;

	onMounted(async () => {
		if (!rootRef.value) return;

		workAnimation = (await import('~/assets/animations/scroll/work.js')).animateContentWork;
		workAnimation.init(rootRef.value);
	});

	onBeforeUnmount(() => {
		rootEl = rootRef.value;
	});

	onUnmounted(() => {
		if (workAnimation && rootEl) workAnimation.cleanup(rootEl);
	});

	const openEntry = (entry) => {
		if (import.meta.client) {
			const active = document.activeElement;
			if (active instanceof HTMLElement) active.blur();
		}

		openWork(entry);
	};
</script>

<template>
	<div
		v-if="rows.length"
		ref="rootRef"
		class="ContentWork"
		:class="{ 'ContentWork--modal-open': isWorkOpen }"
	>
		<StyleTicker
			v-for="(row, rowIndex) in rows"
			:key="`content-work-row-${rowIndex}`"
			class="ContentWork__entries"
			:direction="rowIndex % 2 === 0 ? 'left' : 'right'"
			:paused="isWorkOpen"
			pause-on-hover
			:speed="20"
		>
			<PrimitiveButton
				v-for="(entry, index) in row"
				:key="`content-work-${rowIndex}-${index}`"
				class="ContentWork__entry"
				:label="`View project: ${entry.title}`"
				@click="openEntry(entry)"
			>
				<MediaImageLazy
					v-if="entry.image"
					class="ContentWork__image"
					v-bind="entry.image"
				/>
			</PrimitiveButton>
		</StyleTicker>

		<ClientOnly>
			<UIModalWork />
		</ClientOnly>
	</div>
</template>

<style>
	@import '~/assets/layout/css/media-queries.css';

	.ContentWork {
		display: flex;
		flex-direction: column;
		gap: var(--columns-gap-y);

		&--modal-open &__entry {
			opacity: 0.25;
		}

		&__entries {
			transform: translate3d(0, 0, 0);
			backface-visibility: hidden;
			will-change: transform;
			-webkit-mask-image: linear-gradient(to right, transparent, #000 5%, #000 95%, transparent);
			mask-image: linear-gradient(to right, transparent, #000 5%, #000 95%, transparent);

			.StyleTicker__track,
			.StyleTicker__set {
				gap: var(--columns-gap-x);
			}

			@media (hover: hover) and (pointer: fine) {
				&:has(.ContentWork__entry:hover) {
					.ContentWork__entry {
						opacity: 0.25;
					}
				}
			}

			&:has(.ContentWork__entry:focus-visible) {
				.ContentWork__entry {
					opacity: 0.25;
				}
			}
		}

		&__entry {
			transition: opacity var(--transition-duration-medium);

			@media (hover: hover) and (pointer: fine) {
				&:hover {
					opacity: 1 !important;
				}
			}

			&:focus-visible {
				opacity: 1 !important;
			}

			@media (orientation: portrait) {
				/* width: calc(4 / var(--columns) * (100vw - var(--container-gutter) * 2)); */
				width: column-width(4);
			}

			@media (orientation: landscape) {
				/* width: calc(2 / var(--columns) * (100vw - var(--container-gutter) * 2)); */
				width: column-width(2);
			}
		}

		&__image {
			width: 100%;
			border-radius: var(--radius);
			corner-shape: squircle;
			outline: 1px solid rgba(var(--theme-color-secondary-rgb), 0.05);
			overflow: hidden;
			transition: outline-color var(--theme-color-ease);
		}
	}
</style>
