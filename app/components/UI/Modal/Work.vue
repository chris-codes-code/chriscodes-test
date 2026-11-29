<script setup>
	const { workEntry, isWorkOpen, closeWork } = useModal();

	const isVideoReady = ref(false);
	const hasVideo = computed(() => Boolean(workEntry.value?.vimeo));

	const markVideoReady = () => {
		isVideoReady.value = true;
	};

	const onVimeoLoad = async () => {
		await nextTick();
		markVideoReady();
	};

	watch(workEntry, () => {
		isVideoReady.value = false;
	});
</script>

<template>
	<ModalOverlay
		class="UIModalWork"
		:is-open="isWorkOpen"
		:teleport-to="false"
		@close-modal="closeWork"
	>
		<template
			v-if="workEntry"
			#main
		>
			<div class="UIModalWork__detail">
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
							{{ category }}
						</li>
					</ul>
				</header>

				<div
					v-if="workEntry.vimeo || workEntry.image"
					class="UIModalWork__detail-media"
					:class="{ 'UIModalWork__detail-media--video': hasVideo }"
				>
					<iframe
						v-if="workEntry.vimeo"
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
		</template>
	</ModalOverlay>
</template>

<style>
	.UIModalWork {
		&__detail {
			display: flex;
			flex-direction: column;
			width: 100%;
			max-width: var(--content-width-md);
			margin: 0 auto;
			padding: 0 var(--container-gutter) var(--space-xl);
		}

		&__detail-header {
			display: flex;
			flex-direction: column;
			align-items: flex-start;
			gap: var(--space-md);
			margin-bottom: var(--space-lg);
		}

		&__detail-title {
			margin: 0;
		}

		&__detail-categories {
			display: flex;
			flex-wrap: wrap;
			gap: var(--space-xs);
		}

		&__detail-category {
			padding: 0.35em 0.75em;
			border: 1px solid rgba(var(--theme-ink-rgb), 0.15);
			border-radius: 999px;
			font-size: 0.75rem;
		}

		&__detail-media {
			position: relative;
			width: 100%;
			aspect-ratio: 16 / 9;
			border-radius: 20px;
			corner-shape: squircle;
			overflow: hidden;
			transition: outline-color var(--theme-color-ease);

			&--video {
				background-color: rgba(var(--theme-color-secondary-rgb), 0.25);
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

			&:is(iframe) {
				opacity: 0;
				transition: opacity 0.55s var(--transition-ease-out);
			}

			&--ready:is(iframe) {
				opacity: 1;
			}
		}

		&__detail-keynotes {
			margin-top: var(--space-sm);
		}

		&__detail-link {
			display: inline-flex;
			width: fit-content;
			font-size: 1rem;
		}

		&__detail-description {
			padding-block: var(--space-lg);
		}
	}
</style>
