<script setup>
	import {
		duration as projectDuration,
		ease as projectEase,
		projectBeforeEnter,
		projectEnter,
		projectLeave,
	} from '~/assets/animations/modal/work/index.js';
	import { getGSAP } from '~/assets/animations/utils/gsap-loader';

	const {
		workEntry,
		workEntries,
		workIndex,
		workTotal,
		isWorkOpen,
		closeWork,
		setWorkIndex,
	} = useModal();

	const direction = ref('next');
	const isVideoReady = ref(false);
	const drawerRef = ref(null);
	const videoRef = ref(null);
	const hasVideo = computed(() => Boolean(workEntry.value?.vimeo));
	const canCycle = computed(() => workTotal.value > 1);

	let trayScrollTween = null;
	let videoEnterTween = null;

	const animateVideoIn = () => {
		const video = videoRef.value;
		if (!video || !import.meta.client) return;

		const { gsap } = getGSAP();
		const enterX = direction.value === 'next' ? 5 : -5;

		videoEnterTween?.kill();
		videoEnterTween = gsap.fromTo(
			video,
			{
				opacity: 0,
				x: enterX,
			},
			{
				opacity: 1,
				x: 0,
				duration: projectDuration,
				ease: projectEase,
			},
		);
	};

	const markVideoReady = () => {
		if (isVideoReady.value) return;

		isVideoReady.value = true;
		nextTick(animateVideoIn);
	};

	const onVimeoLoad = () => {
		markVideoReady();
	};

	const getTray = () => document.querySelector('.ModalOverlay.UIModalWork .ModalOverlay__tray');

	const scrollTrayToTop = () => {
		if (!import.meta.client) return;

		const tray = getTray();
		if (!tray || tray.scrollTop === 0) return;

		const { gsap } = getGSAP();

		trayScrollTween?.kill();
		trayScrollTween = gsap.to(tray, {
			scrollTop: 0,
			duration: 0.45,
			ease: 'power2.out',
			overwrite: true,
		});
	};

	onUnmounted(() => {
		trayScrollTween?.kill();
		trayScrollTween = null;
		videoEnterTween?.kill();
		videoEnterTween = null;
	});

	const selectProject = (index, nextDirection = null) => {
		if (index === workIndex.value || index < 0 || index >= workTotal.value) return;

		direction.value =
			nextDirection || (index > workIndex.value ? 'next' : 'previous');

		scrollTrayToTop();
		setWorkIndex(index);
	};

	const goTo = (nextDirection) => {
		if (!canCycle.value) return;

		const total = workTotal.value;
		const current = workIndex.value;
		const nextIndex =
			nextDirection === 'next'
				? (current + 1) % total
				: (current - 1 + total) % total;

		selectProject(nextIndex, nextDirection);
	};

	const onCarouselSelect = (index) => {
		selectProject(index);
	};

	watch(workIndex, () => {
		isVideoReady.value = false;
		videoEnterTween?.kill();
		videoEnterTween = null;
	});

	watch(workEntry, () => {
		isVideoReady.value = false;
		videoEnterTween?.kill();
		videoEnterTween = null;
	});

	watch(isWorkOpen, (open) => {
		if (!open) drawerRef.value?.close?.();
	});

	const animations = {
		beforeEnter: (el) => projectBeforeEnter(el, direction.value),
		enter: (el, done) => projectEnter(el, done),
		leave: (el, done) => projectLeave(el, done, direction.value),
	};
</script>

<template>
	<ModalOverlay
		class="UIModalWork"
		:class="{ 'UIModalWork--has-drawer': canCycle }"
		:is-open="isWorkOpen"
		@close-modal="closeWork"
	>
		<template
			v-if="workEntry"
			#main
		>
			<Transition
				appear
				:css="false"
				mode="out-in"
				@before-enter="animations.beforeEnter"
				@enter="animations.enter"
				@leave="animations.leave"
			>
				<div
					:key="workIndex"
					class="UIModalWork__slider"
				>
					<PrimitiveButton
						v-if="canCycle"
						class="UIModalWork__control UIModalWork__control--previous"
						label="Go to previous project"
						@click="goTo('previous')"
					>
						<SVGIcon icon="previous" />
					</PrimitiveButton>

					<PrimitiveButton
						v-if="canCycle"
						class="UIModalWork__control UIModalWork__control--next"
						label="Go to next project"
						@click="goTo('next')"
					>
						<SVGIcon icon="next" />
					</PrimitiveButton>

					<header class="UIModalWork__detail-header">
						<h2
							v-if="workEntry.title"
							class="UIModalWork__detail-title type-heading type-heading--h2"
						>
							{{ workEntry.title }}
						</h2>

						<ul
							v-if="workEntry.categories?.length"
							class="UIModalWork__detail-categories"
						>
							<li
								v-for="category in workEntry.categories"
								:key="category"
								class="UIModalWork__detail-category"
							>
								<StyleTag theme="primary">
									{{ category }}
								</StyleTag>
							</li>
						</ul>
					</header>

					<div
						v-if="workEntry.vimeo || workEntry.image"
						class="UIModalWork__detail-media"
						:class="{
							'UIModalWork__detail-media--video': hasVideo,
							'UIModalWork__detail-media--ready': hasVideo && isVideoReady,
						}"
					>
						<iframe
							v-if="workEntry.vimeo"
							ref="videoRef"
							class="UIModalWork__detail-video"
							:class="{ 'UIModalWork__detail-video--ready': isVideoReady }"
							:src="`${workEntry.vimeo}${workEntry.vimeo.includes('?') ? '&' : '?'}autoplay=1&muted=1&loop=1&autopause=0&title=0&byline=0&portrait=0`"
							:title="`${workEntry.title || 'Project'} video`"
							allow="autoplay; fullscreen; picture-in-picture"
							@load="onVimeoLoad"
						/>

						<MediaImageLazy
							v-else
							class="UIModalWork__detail-image"
							v-bind="workEntry.image"
						/>
					</div>

					<div
						v-if="workEntry.link"
						class="UIModalWork__detail-keynotes"
					>
						<PrimitiveLink
							v-bind="workEntry.link"
							class="UIModalWork__detail-link"
						>
							<StyleUILink :text="workEntry.link.text" />
						</PrimitiveLink>
					</div>

					<div
						v-if="workEntry.description"
						class="UIModalWork__detail-description"
					>
						<StyleText>
							<PrimitiveHTML :html="workEntry.description" />
						</StyleText>
					</div>
				</div>
			</Transition>
		</template>

		<template
			v-if="canCycle"
			#footer
		>
			<UIModalWorkDrawer
				ref="drawerRef"
				:active-index="workIndex"
				:entries="workEntries"
				@select="onCarouselSelect"
			/>
		</template>
	</ModalOverlay>
</template>

<style>
	@import '~/assets/layout/css/media-queries.css';

	.UIModalWork {
		/* Sticky bar slot; drawer clip host grows upward from it (portfolio transform). */
		&--has-drawer {
			.ModalOverlay__section--footer {
				display: block;
				position: sticky;
				bottom: 0;
				z-index: 30;
				width: 100%;
				height: var(--core-header-height);
				margin-top: calc(-1 * var(--core-header-height));
				overflow: visible;
				pointer-events: none;
			}

			.ModalOverlay__main {
				padding-bottom: var(--core-header-height);
			}
		}

		&__slider {
			display: grid;
			grid-template-columns: minmax(48px, 1fr) minmax(auto, column-width(6)) minmax(48px, 1fr);
			grid-template-rows: auto auto auto auto;
			width: 100%;
			overflow: hidden;
			padding-bottom: var(--space-xl);
		}

		&__control {
			display: flex;
			align-items: center;
			justify-content: center;
			flex-grow: 1;
			padding: 20px;
			grid-row: 2 / span 1;
			color: inherit;

			&--previous {
				grid-column: 1 / span 1;
			}

			&--next {
				grid-column: 3 / span 1;
			}
		}

		&__detail-header {
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			gap: var(--space-md);
			grid-column: 2 / span 1;
			margin-bottom: var(--space-lg);
		}

		&__detail-title {
			margin: 0;
		}

		&__detail-categories {
			display: flex;
			flex-wrap: wrap;
			gap: 0.5em;
			font-size: 0.75rem;
		}

		&__detail-media {
			position: relative;
			grid-column: 2 / span 1;
			width: 100%;
			aspect-ratio: 16 / 9;
			border-radius: var(--radius);
			corner-shape: squircle;
			overflow: hidden;
			outline: 1px solid rgba(var(--theme-modal-ink-rgb), 0.05);

			&--video {
				background-color: rgba(var(--theme-modal-ink-rgb), 0.1);
			}

			&--ready {
				outline-color: transparent;
			}
		}

		&__detail-image,
		&__detail-video {
			width: 100%;
			height: 100%;
		}

		&__detail-video {
			display: block;
			border: 0;
			opacity: 0;
			will-change: transform, opacity;
		}

		&__detail-keynotes {
			grid-column: 2 / span 1;
			margin-top: var(--space-sm);
		}

		&__detail-link {
			display: inline-flex;
			width: fit-content;
			font-size: 1rem;
		}

		&__detail-description {
			grid-column: 2 / span 1;
			padding-block: var(--space-lg);
		}
	}
</style>
