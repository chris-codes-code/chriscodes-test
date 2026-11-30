<script setup>
	import { Swiper } from 'swiper/vue';
	import 'swiper/css';

	const props = defineProps({
		activeIndex: {
			default: 0,
			type: Number,
		},
	});

	const emit = defineEmits(['update:activeIndex']);

	const carousel = ref(null);

	const getSwiper = () => carousel.value?.$el?.swiper ?? carousel.value?.swiper ?? null;

	const refresh = () => {
		const swiper = getSwiper();
		if (!swiper) return;

		swiper.update();
		swiper.slideTo(props.activeIndex, 0);
	};

	watch(
		() => props.activeIndex,
		(value) => {
			const swiper = getSwiper();
			if (!swiper || swiper.activeIndex === value) return;
			swiper.slideTo(value);
		},
	);

	const onSlideChange = (swiper) => {
		emit('update:activeIndex', swiper.activeIndex);
	};

	defineExpose({ refresh });
</script>

<template>
	<Swiper
		ref="carousel"
		class="UICarousel"
		slides-per-view="auto"
		:centered-slides="true"
		:space-between="0"
		:speed="600"
		:initial-slide="activeIndex"
		@slide-change="onSlideChange"
	>
		<slot />
	</Swiper>
</template>

<style>
	.UICarousel {
		width: 100%;
		overflow: hidden;

		.swiper-wrapper {
			display: flex;
		}

		.swiper-slide {
			height: auto;
		}
	}
</style>
