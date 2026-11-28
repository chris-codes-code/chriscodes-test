export const coreHeaderContext = Symbol('coreHeaderContext');

export function useCoreHeader() {
	const isVisible = ref(true);
	const { isHeaderPanelOpen } = useModal();

	let previousY = 0;

	const onScroll = () => {
		if (isHeaderPanelOpen.value) {
			isVisible.value = true;
			previousY = window.scrollY;
			return;
		}

		const y = window.scrollY;

		if (y <= 0 || y < previousY) isVisible.value = true;
		else if (y > previousY) isVisible.value = false;

		previousY = y;
	};

	provide(coreHeaderContext, { isVisible });

	watch(isHeaderPanelOpen, (open) => {
		if (open) isVisible.value = true;
	});

	onMounted(() => {
		previousY = window.scrollY;
		window.addEventListener('scroll', onScroll, { passive: true });
	});

	onUnmounted(() => {
		window.removeEventListener('scroll', onScroll, { passive: true });
	});
}

export function useCoreHeaderContext() {
	return inject(coreHeaderContext, {
		isVisible: ref(true),
	});
}
