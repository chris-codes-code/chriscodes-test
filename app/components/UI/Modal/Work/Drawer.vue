<script setup>
	import { SwiperSlide } from 'swiper/vue';

	defineProps({
		activeIndex: {
			default: 0,
			type: Number,
		},
		entries: {
			default: () => [],
			type: Array,
		},
	});

	const emit = defineEmits(['select']);

	const isOpen = ref(false);
	const carouselRef = ref(null);

	const open = async () => {
		isOpen.value = true;
		await nextTick();
		requestAnimationFrame(() => {
			carouselRef.value?.refresh?.();
		});
	};

	const close = () => {
		isOpen.value = false;
	};

	const toggle = () => {
		if (isOpen.value) close();
		else open();
	};

	defineExpose({ close, isOpen });
</script>

<template>
	<div
		class="UIModalWorkDrawer"
		:class="{ 'UIModalWorkDrawer--open': isOpen }"
	>
		<div class="UIModalWorkDrawer__sections">
			<div class="UIModalWorkDrawer__header">
				<PrimitiveButton
					class="UIModalWorkDrawer__button"
					:active="isOpen"
					:label="isOpen ? 'Hide projects' : 'Show projects'"
					@click="toggle"
				>
					<StyleTag theme="secondary">
						{{ isOpen ? '✕ Close' : 'All projects' }}
					</StyleTag>
				</PrimitiveButton>
			</div>

			<UICarousel
				ref="carouselRef"
				class="UIModalWorkDrawer__previews"
				:active-index="activeIndex"
				@update:active-index="emit('select', $event)"
			>
				<SwiperSlide
					v-for="(entry, index) in entries"
					:key="`ui-modal-work-drawer-${index}`"
					class="UIModalWorkDrawer__preview"
				>
					<UIModalWorkPreview
						:active-index="activeIndex"
						:image="entry.image"
						:index="index"
						:title="entry.title"
						@select="emit('select', $event)"
					/>
				</SwiperSlide>
			</UICarousel>
		</div>
	</div>
</template>

<style>
	.UIModalWorkDrawer {
		--ui-modal-work-drawer-bar-height: var(--core-header-height);
		--ui-modal-work-drawer-offset: calc(100% - var(--ui-modal-work-drawer-bar-height));
		--ui-modal-work-drawer-opacity: 0;

		/* Clip host (portfolio Project__previews): sits on the sticky bar, grows upward. */
		position: absolute;
		right: 0;
		bottom: 0;
		left: 0;
		overflow: hidden;
		pointer-events: none;

		&--open {
			--ui-modal-work-drawer-offset: 0;
			--ui-modal-work-drawer-opacity: 1;
		}

		&__sections {
			width: 100%;
			pointer-events: none;
			color: var(--theme-modal-ink);
			transform: translate3d(0, var(--ui-modal-work-drawer-offset), 0);
			transition: transform 300ms cubic-bezier(0.55, 0.085, 0.68, 0.53);
		}

		&__header {
			display: flex;
			align-items: center;
			justify-content: center;
			width: 100%;
			height: var(--ui-modal-work-drawer-bar-height);
			padding: 0 var(--container-gutter);
			background-color: transparent;
		}

		&__button {
			font-size: 0.75rem;
			text-align: center;
			pointer-events: auto;

			.StyleTag {
				color: var(--color-dark);
				background-color: var(--color-white);
				border-color: var(--color-white);
			}

			&:hover .StyleTag,
			&[data-active='true'] .StyleTag,
			&[data-active='true']:hover .StyleTag {
				color: var(--color-white);
				background-color: var(--color-dark);
				border-color: var(--color-dark);
			}
		}

		&__previews {
			width: 100%;
			padding: var(--space-md) 0;
			pointer-events: auto;
			background-color: var(--theme-modal-surface);
			opacity: var(--ui-modal-work-drawer-opacity);
			transition: opacity 300ms cubic-bezier(0.55, 0.085, 0.68, 0.53);
		}

		&__preview {
			display: flex;
			align-items: center;
			justify-content: center;
			flex: 1 0 auto;
			width: calc(100% - 160px);
			max-width: 360px;
		}
	}

	/* Light themes: start black, invert to white on hover/active. */
	body[data-theme='light'] .UIModalWorkDrawer__button,
	body[data-theme='yellow'] .UIModalWorkDrawer__button {
		.StyleTag {
			color: var(--color-white);
			background-color: var(--color-dark);
			border-color: var(--color-dark);
		}

		&:hover .StyleTag,
		&[data-active='true'] .StyleTag,
		&[data-active='true']:hover .StyleTag {
			color: var(--color-dark);
			background-color: var(--color-white);
			border-color: var(--color-white);
		}
	}
</style>

