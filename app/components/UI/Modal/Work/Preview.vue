<script setup>
	defineProps({
		activeIndex: {
			default: 0,
			type: Number,
		},
		image: {
			default: null,
			type: Object,
		},
		index: {
			required: true,
			type: Number,
		},
		title: {
			default: '',
			type: String,
		},
	});

	defineEmits(['select']);
</script>

<template>
	<PrimitiveButton
		class="UIModalWorkPreview"
		:class="{ 'UIModalWorkPreview--active': activeIndex === index }"
		:disabled="activeIndex === index"
		:label="`View project: ${title}`"
		@click="$emit('select', index)"
	>
		<div class="UIModalWorkPreview__media">
			<MediaImageLazy
				v-if="image"
				class="UIModalWorkPreview__image"
				v-bind="image"
				:height="image.height || 225"
				:width="image.width || 400"
			/>
		</div>

		<span
			v-if="title"
			class="UIModalWorkPreview__title type-ui"
		>
			{{ title }}
		</span>
	</PrimitiveButton>
</template>

<style>
	.UIModalWorkPreview {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--space-sm);
		width: 100%;
		padding: 0 var(--space-xs);
		text-align: center;
		opacity: 0.45;
		transition: opacity var(--transition-medium-ease);

		&:hover,
		&:focus-visible,
		&--active {
			opacity: 1;
		}

		&__media {
			position: relative;
			width: 100%;
			aspect-ratio: 16 / 9;
			border-radius: var(--radius);
			corner-shape: squircle;
			outline: 1px solid rgba(var(--theme-modal-ink-rgb), 0.05);
			overflow: hidden;
			transform: scale(0.92);
			transition:
				transform var(--transition-medium-ease),
				outline-color var(--theme-color-ease);
		}

		&--active &__media,
		&:hover &__media,
		&:focus-visible &__media {
			transform: scale(0.98);
		}

		&__image {
			position: absolute !important;
			inset: 0;
			width: 100% !important;
			height: 100% !important;
			aspect-ratio: auto !important;
		}

		&__title {
			padding-inline: var(--space-2xs, 0.25rem);
		}
	}
</style>
