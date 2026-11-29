<script setup>
	const rootRef = ref(null);
	let animation = null;
	let rootEl = null;

	onMounted(async () => {
		if (!rootRef.value) return;

		animation = (await import('~/assets/animations/intro/landing.js')).animateLandingIntro;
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
		ref="rootRef"
		class="HeroScroller"
	>
		<StylePageWash />

		<div class="HeroScroller__container HeroScroller__container--primary">
			<StyleTitlePrimary
				title="create"
				direction="right"
			/>
		</div>

		<div
			id="about"
			class="HeroScroller__region HeroScroller__region--secondary"
		>
			<CharacterCompanion />

			<div class="HeroScroller__container HeroScroller__container--secondary">
				<StyleTitlePrimary
					title="code"
					level="span"
				/>
			</div>
		</div>
	</div>
</template>

<style>
	.HeroScroller {
		position: relative;
		margin-top: calc(var(--core-header-height) * -1);
		transform-origin: 50% 30%;

		.StylePageWash {
			z-index: 0;
			opacity: 0;
			-webkit-mask-image: linear-gradient(to bottom, #000 55%, transparent 100%);
			mask-image: linear-gradient(to bottom, #000 55%, transparent 100%);
		}

		&__region {
			position: relative;
			z-index: 1;

			&--secondary {
				/* svh stays stable when the mobile URL bar shows/hides */
				height: 50svh;
			}
		}

		&__container {
			position: relative;
			z-index: 1;
			display: flex;
			flex-direction: column;
			justify-content: center;
			height: 50svh;
			isolation: isolate;
			transform: translate3d(0, 0, 0);
			backface-visibility: hidden;

			&--primary {
				padding-top: var(--core-header-height);
			}

			&--secondary {
				position: relative;
				height: 100%;
				padding-bottom: var(--core-header-height);

				/* Muted but AA-safe on both theme backgrounds (~4.5:1+). */
				.StyleTitlePrimary {
					color: color-mix(in srgb, var(--theme-color-secondary) 25%, var(--theme-color-primary));
					transition: color var(--theme-color-ease);
				}
			}
		}
	}
</style>
