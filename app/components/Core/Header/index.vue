<script setup>
	import { lockBodyScroll, unlockBodyScroll } from '~/assets/animations/utils/body-scroll-lock';
	import { scrollToTop } from '~/assets/animations/utils/scroll-to-anchor';

	const route = useRoute();
	const router = useRouter();
	const { isVisible } = useCoreHeaderContext();
	const { isHeaderPanelOpen, closeAll } = useModal();

	defineProps({
		links: {
			default: null,
			type: Array,
		},
	});

	watch(
		() => route.fullPath,
		() => closeAll(),
	);

	watch(isHeaderPanelOpen, (isOpen) => {
		if (!import.meta.client) return;

		if (isOpen) lockBodyScroll();
		else unlockBodyScroll();
	});

	onBeforeUnmount(() => {
		if (isHeaderPanelOpen.value) unlockBodyScroll();
	});

	const onLogoClick = (event) => {
		closeAll();

		if (route.path !== '/') return;

		event.preventDefault();

		if (route.hash) router.push({ path: '/' });

		scrollToTop();
	};

	const classObj = computed(() => ({
		'CoreHeader--hidden': !isVisible.value,
		'CoreHeader--panel-open': isHeaderPanelOpen.value,
	}));
</script>

<template>
	<header
		class="CoreHeader"
		:class="classObj"
	>
		<div
			class="CoreHeader__scrim"
			:class="{ 'CoreHeader__scrim--open': isHeaderPanelOpen }"
			@click="closeAll"
		/>

		<div class="CoreHeader__main">
			<BlockContainer>
				<div class="CoreHeader__container">
					<div class="CoreHeader__island">
						<div
							class="CoreHeader__background"
							aria-hidden="true"
						/>

						<CoreHeaderPanel>
							<template #menu>
								<CoreHeaderMenu :links="links" />
							</template>

							<template #contact>
								<CoreHeaderContact />
							</template>
						</CoreHeaderPanel>

						<div class="CoreHeader__sections">
							<div class="CoreHeader__section CoreHeader__section--start">
								<div class="CoreHeader__controls">
									<ButtonMenu />

									<ButtonTheme />
								</div>

								<div class="CoreHeader__navigation CoreHeader__navigation--desktop">
									<CoreNavigationDesktop :links="links" />
								</div>
							</div>

							<div class="CoreHeader__section CoreHeader__section--center">
								<PrimitiveLink
									label="Home"
									:url="'/'"
									@click="onLogoClick"
								>
									<SVGIcon
										class="CoreHeader__logo"
										icon="logo"
									/>
								</PrimitiveLink>
							</div>

							<div class="CoreHeader__section CoreHeader__section--end">
								<ButtonProject />
							</div>
						</div>
					</div>
				</div>
			</BlockContainer>
		</div>
	</header>
</template>

<style>
	@import '~/assets/layout/css/media-queries.css';

	.CoreHeader {
		--core-header-container-height: 50px;
		--core-header-inset: 4px;
		--core-header-scale: 1;
		--core-header-opacity: 1;
		--core-header-ease: var(--transition-ease-out);

		pointer-events: none;

		&--hidden {
			--core-header-scale: 0.95;
			--core-header-opacity: 0;
		}

		&__scrim {
			position: fixed;
			z-index: 0;
			inset: 0;
			background-color: rgba(var(--theme-color-primary-rgb), 0.5);
			backdrop-filter: blur(5px);
			transform: translate3d(0, 0, 0);
			opacity: 0;
			visibility: hidden;
			pointer-events: none;
			transition:
				background-color var(--theme-color-ease),
				opacity 0.3s cubic-bezier(0, 0, 0.2, 1),
				visibility 0.3s cubic-bezier(0, 0, 0.2, 1);

			&--open {
				opacity: 1;
				visibility: visible;
				pointer-events: auto;
			}
		}

		&__main {
			position: relative;
			z-index: 1;
			pointer-events: auto;
		}

		&__background {
			position: absolute;
			z-index: 0;
			inset: 0;
			background-color: rgba(var(--theme-color-primary-rgb), 0.5);
			border-radius: calc(var(--radius) + var(--core-header-inset));
			outline: 1px solid rgba(var(--theme-color-secondary-rgb), 0.05);
			overflow: hidden;
			corner-shape: squircle;
			transition:
				background-color var(--theme-color-ease),
				outline-color var(--theme-color-ease);
			backdrop-filter: blur(8px);
			box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
		}

		&__container {
			display: flex;
			align-items: center;
			justify-content: center;
			height: var(--core-header-height);
		}

		&__island {
			position: relative;
			margin: 0 auto;
			height: var(--core-header-container-height);
			width: fit-content;
			min-width: min(100%, 360px);
			transform: translate3d(0, 0, 0);
			backface-visibility: hidden;
			scale: var(--core-header-scale);
			opacity: var(--core-header-opacity);
			transform-origin: center;
			transition:
				scale 0.3s var(--core-header-ease),
				opacity 0.3s var(--core-header-ease);

			.CoreHeader--hidden & {
				pointer-events: none;
			}
		}

		&__sections {
			position: relative;
			z-index: 1;
			display: flex;
			gap: var(--space-sm);
			padding: var(--core-header-inset);
			height: var(--core-header-container-height);
			width: 100%;
			max-width: 400px;
			color: var(--theme-color-secondary);
			transform: translate3d(0, 0, 0);
			backface-visibility: hidden;
			transition: var(--theme-interactive-transition);

			.CoreHeader--panel-open & {
				color: var(--theme-color-primary);
			}
		}

		&__controls {
			display: flex;
			align-items: stretch;
			gap: var(--space-xs);
			height: 100%;
		}

		&__section {
			display: flex;
			align-items: center;
			height: 100%;

			&--start,
			&--end {
				flex: 1;
			}

			&--start {
				justify-content: flex-start;
			}

			&--center {
				justify-content: center;
			}

			&--end {
				justify-content: flex-end;
			}
		}

		&__navigation {
			&--mobile {
				display: block;
			}

			&--desktop {
				display: none;
			}
		}

		&__logo {
			width: auto;
			max-width: 100%;
			max-height: 15px;
			position: relative;
			top: -1px;
		}
	}
</style>
