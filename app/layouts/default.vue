<script setup>
	const { navigation, notification } = await useSiteContent();
	const isDev = import.meta.dev;
	const { theme } = useTheme();

	useHead(() => ({
		bodyAttrs: {
			'data-theme': theme.value,
		},
	}));

	useCoreHeader();
</script>

<template>
	<div
		class="Layout"
		:style="{
			'--core-notification-height': notification?.text ? '40px' : '0px',
		}"
	>
		<CoreHeaderNotification
			v-if="notification"
			:link="notification.link"
			:text="notification.text"
		/>

		<div class="Layout__header">
			<CoreHeader :links="navigation.links" />
		</div>

		<div class="Layout__content">
			<main class="Layout__main">
				<slot />
			</main>

			<!-- <div class="Layout__footer">
				<CoreFooter />
			</div> -->
		</div>

		<!-- <CharacterCompanion /> -->

		<div class="Layout__overlay">
			<!-- <CoreCookies /> -->

			<DeveloperGrid v-if="isDev" />
		</div>

		<div id="teleports" />
	</div>
</template>

<style>
	.Layout {
		--core-header-height: 110px;
		--core-total-header-height: calc(var(--core-header-height) + var(--core-notification-height));

		&__header {
			position: sticky;
			top: 0;
			z-index: 10;
			pointer-events: none;

			&:has(.CoreHeader--panel-open) {
				z-index: 28;
			}
		}

		&__content {
			position: relative;
			z-index: 0;
		}

		&__main {
			min-height: 100vh;
		}

		&__overlay {
			position: relative;
			z-index: 30;
		}
	}
</style>
