<script setup>
	const SPEED = 60; // px per second
	const BREAK = '✱';

	const props = defineProps({
		title: {
			default: null,
			type: String,
		},
		level: {
			default: 'h1',
			type: String,
			validator: (value) => ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'span'].includes(value),
		},
		direction: {
			default: 'left',
			type: String,
			validator: (value) => ['left', 'right'].includes(value),
		},
		color: {
			default: null,
			type: String,
			validator: (value) => !value || ['accent', 'black', 'white', 'dark'].includes(value),
		},
	});

	const colorStyle = computed(() => {
		if (!props.color) return undefined;

		const token = props.color === 'accent' ? 'accent-text' : props.color;
		return { color: `var(--color-${token})` };
	});

	const label = computed(() => {
		if (!props.title?.trim()) return '';

		return `${props.title.trim().toUpperCase().split(/\s+/).join(` ${BREAK} `)} ${BREAK}`;
	});
</script>

<template>
	<StyleTicker
		v-if="label"
		class="StyleTitlePrimary"
		:direction="direction"
		:speed="SPEED"
		:style="colorStyle"
	>
		<component
			:is="level"
			class="StyleTitlePrimary__text"
		>
			{{ label }}
		</component>
	</StyleTicker>
</template>

<style>
	.StyleTitlePrimary {
		&__text {
			flex-shrink: 0;
			margin: 0;
			font: var(--font-heading);
			font-size: calc(50svh - var(--core-header-height));
			white-space: nowrap;
			line-height: 1;

			&::after {
				content: '\00a0';
			}
		}
	}
</style>
