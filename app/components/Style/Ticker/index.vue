<script setup>
	const props = defineProps({
		direction: {
			default: 'left',
			type: String,
			validator: (value) => ['left', 'right'].includes(value),
		},
		paused: {
			default: false,
			type: Boolean,
		},
		pauseOnHover: {
			default: false,
			type: Boolean,
		},
		speed: {
			default: 60, // px per second
			type: Number,
		},
	});

	const { isPagePaused } = useModal();

	const rootRef = ref(null);
	const trackRef = ref(null);
	const setCount = ref(2);
	const inView = ref(false);

	let resizeObserver;
	let intersectionObserver;
	let lastRootWidth = 0;
	let lastSetWidth = 0;

	const isPaused = computed(() => props.paused || !inView.value || isPagePaused.value);

	const syncCloneFocus = () => {
		const track = trackRef.value;
		if (!track) return;

		[...track.children].forEach((set, index) => {
			if (index === 0) return;

			set.querySelectorAll('a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])').forEach((el) => {
				el.setAttribute('tabindex', '-1');
			});
		});
	};

	// Clones stay clickable for the marquee, but must not take focus — otherwise
	// Chrome warns: aria-hidden ancestor + focused descendant.
	const onClonePointerDown = (event) => {
		const track = trackRef.value;
		const set = event.target.closest?.('.StyleTicker__set');
		if (!track || !set || set === track.children[0]) return;

		if (event.target.closest?.('a, button, input, select, textarea, [tabindex]')) {
			event.preventDefault();

			if (document.activeElement instanceof HTMLElement) {
				document.activeElement.blur();
			}
		}
	};

	const updateDuration = () => {
		const track = trackRef.value;
		if (!track?.scrollWidth) return;

		track.style.animationDuration = `${track.scrollWidth / 2 / props.speed}s`;
		syncCloneFocus();
	};

	const update = ({ force = false } = {}) => {
		const root = rootRef.value;
		const track = trackRef.value;
		const first = track?.children[0];
		if (!root || !track || !first?.offsetWidth) return;

		const rootWidth = root.offsetWidth;
		const setWidth = first.offsetWidth;

		if (!force && rootWidth === lastRootWidth && setWidth === lastSetWidth) return;

		lastRootWidth = rootWidth;
		lastSetWidth = setWidth;
		setCount.value = Math.max((Math.ceil(rootWidth / setWidth) + 1) * 2, 2);

		nextTick(updateDuration);
	};

	onMounted(() => {
		update({ force: true });

		resizeObserver = new ResizeObserver(() => update());
		resizeObserver.observe(rootRef.value);

		const firstSet = trackRef.value?.children[0];
		if (firstSet) resizeObserver.observe(firstSet);

		intersectionObserver = new IntersectionObserver(
			([entry]) => {
				inView.value = entry.isIntersecting;
			},
			{ rootMargin: '50px 0px', threshold: 0 },
		);
		intersectionObserver.observe(rootRef.value);

		trackRef.value?.addEventListener('pointerdown', onClonePointerDown, true);
	});

	onUnmounted(() => {
		resizeObserver?.disconnect();
		intersectionObserver?.disconnect();
		trackRef.value?.removeEventListener('pointerdown', onClonePointerDown, true);
	});

	watch(
		() => props.speed,
		() => nextTick(updateDuration),
	);
</script>

<template>
	<div
		ref="rootRef"
		class="StyleTicker"
		:class="{
			'StyleTicker--right': direction === 'right',
			'StyleTicker--paused': isPaused,
			'StyleTicker--pause-on-hover': pauseOnHover,
			'StyleTicker--playing': !isPaused,
		}"
	>
		<div
			ref="trackRef"
			class="StyleTicker__track"
		>
			<div
				v-for="index in setCount"
				:key="`style-ticker-set-${index}`"
				class="StyleTicker__set"
				:aria-hidden="index > 1 ? 'true' : undefined"
			>
				<slot />
			</div>
		</div>
	</div>
</template>

<style>
	.StyleTicker {
		width: 100%;
		overflow-x: clip;

		&__track {
			display: flex;
			width: max-content;
			transform: translate3d(0, 0, 0);
			backface-visibility: hidden;
			will-change: transform;
			animation: style-ticker linear infinite;
		}

		&--playing &__track {
			will-change: transform;
		}

		&--right &__track {
			animation-direction: reverse;
		}

		&--paused &__track,
		&--pause-on-hover:hover &__track {
			animation-play-state: paused;
		}

		&__set {
			display: flex;
			flex-shrink: 0;
		}
	}

	@keyframes style-ticker {
		to {
			translate: -50%;
		}
	}
</style>
