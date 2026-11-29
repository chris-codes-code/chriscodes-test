<script setup>
	const { theme, themes, setTheme } = useTheme();
</script>

<template>
	<div
		class="CoreHeaderThemes"
		role="group"
		aria-label="Colour themes"
	>
		<button
			v-for="option in themes"
			:key="option.id"
			type="button"
			class="CoreHeaderThemes__swatch"
			:class="{ 'CoreHeaderThemes__swatch--active': theme === option.id }"
			:style="{ '--swatch-bg': option.swatch }"
			:aria-label="`${option.label} theme`"
			:aria-pressed="theme === option.id"
			@click="setTheme(option.id)"
		/>
	</div>
</template>

<style>
	.CoreHeaderThemes {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 10px;

		&__swatch {
			width: 1.5rem;
			height: 1.5rem;
			padding: 2px;
			appearance: none;
			cursor: pointer;
			background-color: var(--swatch-bg);
			background-clip: content-box;
			border: 1px solid rgba(var(--theme-ink-rgb), 0.1);
			border-radius: 50%;
			transition:
				background-color var(--transition-fast-ease),
				border-color var(--theme-color-ease);

			&:hover,
			&:focus-visible {
				border-color: rgba(var(--theme-ink-rgb), 0.2);
			}

			&:focus-visible {
				outline: none;
			}

			&--active {
				border-color: rgba(var(--theme-ink-rgb), 0.2);
			}
		}
	}
</style>
