<script setup>
	const { isDarkish, toggleTheme } = useTheme();
</script>

<template>
	<PrimitiveButton
		class="ButtonTheme"
		label="Change theme"
		@click="toggleTheme"
	>
		<StyleUIButtonIcon>
			<Transition
				name="theme"
				mode="out-in"
			>
				<SVGIcon
					v-if="isDarkish"
					key="dark"
					class="ButtonTheme__icon"
					icon="dark"
					override-size
					style="width: 14px; height: 14px"
				/>

				<SVGIcon
					v-else
					key="light"
					class="ButtonTheme__icon"
					icon="light"
					override-size
					style="width: 20px; height: 20px"
				/>
			</Transition>
		</StyleUIButtonIcon>
	</PrimitiveButton>
</template>

<style>
	.ButtonTheme {
		display: flex;
		height: 100%;
		color: inherit;
	}
</style>
