<script setup>
	import { prefersReducedMotion } from '~/assets/animations/utils/reduced-motion';

	const enabled = !prefersReducedMotion();
	const rootRef = ref(null);
	const canvasRef = ref(null);
	const { theme } = useTheme();
	const { isHeaderPanelOpen, isMasonryOpen, isWorkOpen } = useModal();

	let wash = null;
	let idleId = 0;
	let inView = true;
	let intersectionObserver = null;

	const isChromeOpen = computed(
		() => isHeaderPanelOpen.value || isWorkOpen.value || isMasonryOpen.value,
	);

	const syncPaused = () => {
		wash?.setPaused(!inView || isChromeOpen.value);
	};

	const startWash = async () => {
		const canvas = canvasRef.value;
		const container = rootRef.value;
		if (!canvas || !container || wash) return;

		const { createHeaderGlyphs } = await import('~/utils/header-glyphs.js');

		wash = createHeaderGlyphs(canvas, {
			getTheme: () => theme.value,
			getContainer: () => rootRef.value || canvas,
		});
		syncPaused();
	};

	const queueStart = () => {
		if (wash || !canvasRef.value || !rootRef.value) return;

		if ('requestIdleCallback' in window) {
			idleId = window.requestIdleCallback(() => startWash(), { timeout: 800 });
		} else {
			idleId = window.setTimeout(() => startWash(), 120);
		}
	};

	if (enabled) {
		onMounted(() => {
			queueStart();

			if (!rootRef.value) return;

			intersectionObserver = new IntersectionObserver(
				([entry]) => {
					inView = Boolean(entry?.isIntersecting);
					syncPaused();
				},
				{ rootMargin: '80px', threshold: 0 },
			);
			intersectionObserver.observe(rootRef.value);
		});

		watch([canvasRef, rootRef], queueStart);
		watch(theme, () => wash?.setTheme());
		watch(isChromeOpen, syncPaused);

		onBeforeUnmount(() => {
			if ('cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
			else window.clearTimeout(idleId);

			intersectionObserver?.disconnect();
			wash?.destroy();
			wash = null;
		});
	}
</script>

<template>
	<div
		v-if="enabled"
		ref="rootRef"
		class="StylePageWash"
		aria-hidden="true"
	>
		<canvas
			ref="canvasRef"
			class="StylePageWash__canvas"
		/>
	</div>
</template>

<style>
	.StylePageWash {
		position: absolute;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
		border-radius: inherit;

		&__canvas {
			display: block;
			width: 100%;
			height: 100%;
		}
	}
</style>
