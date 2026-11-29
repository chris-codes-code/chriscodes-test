<script setup>
	defineProps({
		items: {
			default: () => [],
			type: Array,
		},
	});

	const { openMasonry } = useModal();

	const openItem = (item) => {
		if (import.meta.client && document.activeElement instanceof HTMLElement) {
			document.activeElement.blur();
		}

		openMasonry(item);
	};

	const rootRef = ref(null);
	let animation = null;
	let rootEl = null;

	onMounted(async () => {
		if (!rootRef.value) return;

		animation = (await import('~/assets/animations/scroll/masonry.js')).animateContentMasonry;
		animation.init(rootRef.value);
	});

	onBeforeUnmount(() => {
		rootEl = rootRef.value;
	});

	onUnmounted(() => {
		if (animation && rootEl) animation.cleanup(rootEl);
	});
</script>

<template>
	<div
		v-if="items.length"
		ref="rootRef"
		class="ContentMasonry"
	>
		<BlockContainer>
			<UIMasonry :item-count="items.length">
				<UIMasonryItem
					v-for="item in items"
					:key="item.id"
					class="ContentMasonry__item"
				>
					<article class="ContentMasonry__card">
						<PrimitiveButton
							v-if="item.image && item.body"
							class="ContentMasonry__image-button"
							:label="`Read more: ${item.title}`"
							@click="openItem(item)"
						>
							<MediaImageLazy
								class="ContentMasonry__image"
								v-bind="item.image"
							/>
						</PrimitiveButton>

						<MediaImageLazy
							v-else-if="item.image"
							class="ContentMasonry__image"
							v-bind="item.image"
						/>

						<div class="ContentMasonry__content">
							<h3
								v-if="item.title"
								class="ContentMasonry__title type-heading type-heading--h3"
							>
								{{ item.title }}
							</h3>

							<StyleText
								v-if="item.text"
								class="ContentMasonry__text"
							>
								<PrimitiveHTML :html="item.text" />
							</StyleText>

							<PrimitiveButton
								v-if="item.body"
								class="ContentMasonry__read-more"
								:label="`Read more: ${item.title}`"
								@click="openItem(item)"
							>
								<StyleUIButton>Read more</StyleUIButton>
							</PrimitiveButton>
						</div>
					</article>
				</UIMasonryItem>
			</UIMasonry>
		</BlockContainer>

		<ClientOnly>
			<UIModalMasonry />
		</ClientOnly>
	</div>
</template>

<style>
	@import '~/assets/layout/css/media-queries.css';

	.ContentMasonry {
		&__item {
			width: 50%;

			@media (--screen-tablet) {
				width: calc(100% / 3);
			}

			@media (--screen-desktop) {
				width: 25%;
			}
		}

		&__card {
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			gap: var(--space-sm);
		}

		&__image-button {
			display: block;
			width: 100%;
			cursor: pointer;
		}

		&__image {
			width: 100%;
			height: auto;
			overflow: hidden;
			border-radius: var(--radius);
			corner-shape: squircle;
			outline: 1px solid rgba(var(--theme-color-secondary-rgb), 0.05);
			transition: outline-color var(--theme-color-ease);
		}

		&__content {
			display: flex;
			flex-direction: column;
			gap: var(--space-sm);
			padding: var(--space-sm);

			@media (--screen-tablet-min) {
				padding: var(--space-sm) var(--space-md) var(--space-sm);
			}
		}

		&__title {
			margin: 0;
			font-size: 1.25rem;
			line-height: 1.3;
		}

		&__text {
			font-size: 16px;
			line-height: 1.45;

			p {
				font-size: 16px;
				line-height: 1.45;
			}
		}

		&__read-more {
			width: fit-content;
			margin-top: var(--space-xs);
		}
	}
</style>
