<script setup>
	const { masonryItem, isMasonryOpen, closeMasonry } = useModal();
</script>

<template>
	<ModalOverlay
		class="UIModalMasonry"
		:is-open="isMasonryOpen"
		:teleport-to="false"
		@close-modal="closeMasonry"
	>
		<template
			v-if="masonryItem"
			#main
		>
			<div class="UIModalMasonry__detail">
				<header class="UIModalMasonry__detail-header">
					<h2
						v-if="masonryItem.title"
						class="UIModalMasonry__detail-title type-heading type-heading--h2"
					>
						{{ masonryItem.title }}
					</h2>
				</header>

				<div
					v-if="masonryItem.image"
					class="UIModalMasonry__detail-media"
				>
					<MediaImageLazy
						class="UIModalMasonry__detail-image"
						v-bind="masonryItem.image"
					/>
				</div>

				<div
					v-if="masonryItem.body"
					class="UIModalMasonry__detail-body"
				>
					<StyleText>
						<PrimitiveHTML :html="masonryItem.body" />
					</StyleText>
				</div>
			</div>
		</template>
	</ModalOverlay>
</template>

<style>
	.UIModalMasonry {
		&__detail {
			display: flex;
			flex-direction: column;
			width: 100%;
			max-width: var(--content-width-md);
			margin: 0 auto;
			padding: 0 var(--container-gutter) var(--space-xl);
		}

		&__detail-header {
			margin-bottom: var(--space-lg);
		}

		&__detail-title {
			margin: 0;
		}

		&__detail-media {
			width: 100%;
			aspect-ratio: 16 / 9;
			border-radius: 20px;
			corner-shape: squircle;
			outline: 1px solid rgba(var(--theme-color-secondary-rgb), 0.05);
			overflow: hidden;
			transition: outline-color var(--theme-color-ease);
		}

		&__detail-image {
			width: 100%;
			height: 100%;
		}

		&__detail-body {
			padding-block: var(--space-lg);
		}
	}
</style>
