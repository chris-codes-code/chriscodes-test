<script setup>
	import { animateModalOverlay as overlayAnimation } from '~/assets/animations/modal/overlay/index.js';

	defineOptions({
		inheritAttrs: false,
	});

	defineProps({
		isOpen: {
			default: false,
			type: Boolean,
		},
		teleportTo: {
			default: '#teleports',
			type: [String, Boolean],
		},
	});

	const attrs = useAttrs();
	const emit = defineEmits(['close-modal', 'modal-opening', 'modal-opened', 'modal-closing', 'modal-closed']);

	let modalElement = null;

	onUnmounted(() => {
		if (modalElement) overlayAnimation.cleanup(modalElement);
	});

	const callbacks = {
		afterEnter: () => emit('modal-opened'),
		afterLeave: () => emit('modal-closed'),
		onEnter: () => emit('modal-opening'),
		onLeave: () => emit('modal-closing'),
	};

	const animateModalOverlay = {
		afterLeave: (el) => {
			modalElement = el;
			overlayAnimation.cleanup(el);
		},
		beforeEnter: (el) => {
			modalElement = el;
			overlayAnimation.beforeEnter(el);
		},
		onEnter: (el, done) => {
			modalElement = el;
			overlayAnimation.onEnter(el, done, callbacks);
		},
		onLeave: (el, done) => {
			modalElement = el;
			overlayAnimation.onLeave(el, done, callbacks);
		},
	};
</script>

<template>
	<Teleport
		:disabled="teleportTo === false"
		:to="teleportTo || '#teleports'"
	>
		<Transition
			:css="false"
			@after-leave="animateModalOverlay.afterLeave"
			@before-enter="animateModalOverlay.beforeEnter"
			@enter="animateModalOverlay.onEnter"
			@leave="animateModalOverlay.onLeave"
		>
			<div
				v-if="isOpen"
				class="ModalOverlay"
				v-bind="attrs"
				role="dialog"
				aria-modal="true"
			>
				<PrimitiveButton
					label="Close Modal"
					class="ModalOverlay__overlay"
					@click="emit('close-modal')"
				/>

				<div class="ModalOverlay__container">
					<div
						class="ModalOverlay__tray"
						data-lenis-prevent
					>
						<div class="ModalOverlay__sections">
							<div class="ModalOverlay__section ModalOverlay__section--header">
								<PrimitiveButton
									label="Close Modal"
									class="ModalOverlay__close-button"
									@click="emit('close-modal')"
								>
									<SVGIcon icon="close" />
								</PrimitiveButton>
							</div>

							<div class="ModalOverlay__section ModalOverlay__section--main">
								<div class="ModalOverlay__main">
									<slot name="main" />
								</div>
							</div>

							<div class="ModalOverlay__section ModalOverlay__section--footer">
								<slot name="footer" />
							</div>
						</div>
					</div>
				</div>
			</div>
		</Transition>
	</Teleport>
</template>

<style>
	@import '~/assets/layout/css/media-queries.css';

	.ModalOverlay {
		position: fixed;
		z-index: 30;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100vh;
		height: 100dvh;

		&__overlay {
			position: absolute;
			z-index: 10;
			inset: 0;
			background-color: rgba(var(--theme-color-primary-rgb), 0.5);
			backdrop-filter: blur(5px);
			transform: translate3d(0, 0, 0);
			backface-visibility: hidden;
			transform-style: preserve-3d;
			will-change: opacity;
			transition: background-color var(--theme-color-ease);
		}

		&__container {
			position: relative;
			z-index: 20;
			width: calc(100% - var(--container-gutter) * 2);
			max-width: var(--content-width-max);
			height: 100%;
			padding: calc(var(--container-gutter) / 2) 0;
		}

		&__tray {
			--theme-ink-rgb: var(--theme-modal-ink-rgb);

			position: relative;
			width: 100%;
			height: 100%;
			overflow: auto;
			background-color: var(--theme-modal-surface);
			color: var(--theme-modal-ink);
			border-radius: var(--radius);
			corner-shape: squircle;
			border: 1px solid rgba(var(--theme-modal-ink-rgb), 0.05);
			box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
			-webkit-overflow-scrolling: touch;
			overscroll-behavior: none;
			transform: translate3d(0, 0, 0);
			backface-visibility: hidden;
			transform-style: preserve-3d;
			will-change: transform;
			transition: var(--theme-transition);
		}

		&__sections {
			position: relative;
			z-index: 0;
			display: flex;
			flex-direction: column;
			min-height: 100%;
		}

		&__section {
			&--header,
			&--footer {
				position: sticky;
				z-index: 20;
				display: flex;
				align-items: center;
				width: 100%;
			}

			&--header {
				top: 0;
				height: var(--core-header-height);
			}

			&--main {
				position: relative;
				z-index: 10;
				display: flex;
				flex-grow: 1;
				width: 100%;
			}

			&--footer {
				bottom: 0;
				height: var(--core-header-height);
				display: none;
			}
		}

		&__main {
			display: flex;
			flex-direction: column;
			flex-grow: 1;
			width: 100%;
		}

		&__close-button {
			display: flex;
			align-items: center;
			justify-content: flex-end;
			gap: var(--space-sm);
			width: 100%;
			height: 100%;
			padding: var(--container-gutter);
		}
	}
</style>
