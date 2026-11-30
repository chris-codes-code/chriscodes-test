<script setup>
	defineProps({
		theme: {
			default: 'primary',
			type: String,
			validator: (value) => ['primary', 'secondary'].includes(value),
		},
	});
</script>

<template>
	<span
		class="StyleTag"
		:class="`StyleTag--theme-${theme}`"
	>
		<slot />
	</span>
</template>

<style>
	.StyleTag {
		--style-tag-color: var(--theme-modal-ink);
		--style-tag-background-color: var(--theme-modal-surface);
		--style-tag-border-color: var(--theme-modal-ink);
		--style-tag-hover-color: var(--theme-modal-ink);

		&--theme {
			&-primary {
				--style-tag-color: var(--theme-modal-ink);
				--style-tag-background-color: var(--theme-modal-surface);
				--style-tag-border-color: var(--theme-modal-ink);
				--style-tag-hover-color: var(--theme-modal-ink);
			}

			&-secondary {
				--style-tag-color: var(--theme-modal-surface);
				--style-tag-background-color: var(--theme-modal-ink);
				--style-tag-border-color: var(--theme-modal-ink);
				--style-tag-hover-color: var(--theme-modal-ink);
			}
		}

		display: block;
		padding: 0.75em 2em;
		color: var(--style-tag-color);
		background-color: var(--style-tag-background-color);
		border: 1px solid var(--style-tag-border-color);
		border-radius: 3em;
		white-space: nowrap;
		overflow: hidden;
		transition: var(--theme-transition);

		a[data-active='true'] &,
		button[data-active='true'] & {
			color: var(--style-tag-hover-color);
			border-color: var(--style-tag-hover-color);
			background-color: transparent;
		}

		@media (hover: hover) and (pointer: fine) {
			a:hover &,
			a[data-active='true'] &,
			button:hover &,
			button[data-active='true'] & {
				color: var(--style-tag-hover-color);
				border-color: var(--style-tag-hover-color);
				background-color: transparent;
			}
		}
	}
</style>
