<script setup>
	const props = defineProps({
		playbackId: {
			required: true,
			type: String,
		},
		poster: {
			default: null,
			type: String,
		},
		title: {
			default: '',
			type: String,
		},
	});

	const emit = defineEmits(['ready', 'error']);

	const hasError = ref(false);
	const isReady = ref(false);
	const playerRef = ref(null);

	watch(
		() => props.playbackId,
		() => {
			hasError.value = false;
			isReady.value = false;
		},
	);

	const markReady = () => {
		if (isReady.value || hasError.value) return;

		isReady.value = true;
		emit('ready');
	};

	const onError = () => {
		hasError.value = true;
		isReady.value = false;
		emit('error');
	};

	const onPlaying = () => {
		markReady();
	};

	const onLoadedData = () => {
		// Prefer playing, but loadeddata covers paused-ready cases.
		if (playerRef.value?.paused === false) markReady();
	};

	onMounted(() => {
		const player = playerRef.value;
		if (!player) return;

		player.addEventListener('error', onError);
		player.addEventListener('playing', onPlaying);
		player.addEventListener('loadeddata', onLoadedData);
	});

	onBeforeUnmount(() => {
		const player = playerRef.value;
		if (!player) return;

		player.removeEventListener('error', onError);
		player.removeEventListener('playing', onPlaying);
		player.removeEventListener('loadeddata', onLoadedData);
	});
</script>

<template>
	<div
		class="MediaMuxPlayer"
		:class="{ 'MediaMuxPlayer--ready': isReady }"
	>
		<img
			v-if="poster && hasError"
			class="MediaMuxPlayer__poster"
			:alt="title || ''"
			:src="poster"
		/>

		<ClientOnly>
			<mux-player
				v-show="!hasError"
				ref="playerRef"
				class="MediaMuxPlayer__player"
				:metadata-video-id="playbackId"
				:metadata-video-title="title"
				:playback-id="playbackId"
				:poster="poster || undefined"
				preload="auto"
				autoplay
				muted
				loop
				playsinline
				stream-type="on-demand"
				thumbnail-time="0"
			/>
		</ClientOnly>
	</div>
</template>

<style>
	.MediaMuxPlayer {
		position: relative;
		width: 100%;
		height: 100%;

		&__player,
		&__poster {
			position: absolute;
			inset: 0;
			display: block;
			width: 100%;
			height: 100%;
			object-fit: cover;
			background: transparent;
		}

		&__player {
			--media-object-fit: cover;
			opacity: 0;
			transition: opacity 0.55s var(--transition-ease-out, cubic-bezier(0, 0, 0.2, 1));
		}

		&--ready &__player {
			opacity: 1;
		}
	}
</style>
