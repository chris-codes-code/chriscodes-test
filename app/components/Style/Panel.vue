<script setup>
	defineProps({
		size: {
			default: null,
			type: String,
		},
	});
</script>

<template>
	<div
		class="StylePanel"
		:class="{ [`StylePanel--size-${size}`]: size }"
	>
		<slot />
	</div>
</template>

<style>
	.StylePanel {
		padding: 1.5em 2em;

		&--size {
			&-sm {
				padding: 0.5em 1em;
			}
		}
	}
</style>
