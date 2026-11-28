export function useScrollVisibility({
	getActivationDistance = () => 0,
	showThreshold = 50,
	isActive = () => true,
	onShow = null,
	onHide = null,
} = {}) {
	const isVisible = ref(true);

	let previousScrollY = 0;
	let scrollUpStartY = null;

	const show = ({ snap = false } = {}) => {
		isVisible.value = true;
		onShow?.({ snap });
	};

	const hide = ({ snap = false } = {}) => {
		isVisible.value = false;
		onHide?.({ snap });
	};

	const handleScroll = () => {
		const scrollY = window.scrollY;

		if (!isActive()) {
			scrollUpStartY = null;
			if (!isVisible.value) show({ snap: true });
			previousScrollY = scrollY;
			return;
		}

		if (scrollY <= getActivationDistance()) {
			scrollUpStartY = null;
			if (!isVisible.value) show();
			previousScrollY = scrollY;
			return;
		}

		const scrollingDown = scrollY > previousScrollY;

		if (scrollingDown) {
			scrollUpStartY = null;
			if (isVisible.value) hide();
		} else if (!isVisible.value) {
			if (scrollUpStartY === null) scrollUpStartY = scrollY;
			if (scrollUpStartY - scrollY >= showThreshold) {
				scrollUpStartY = null;
				show();
			}
		} else {
			scrollUpStartY = null;
		}

		previousScrollY = scrollY;
	};

	let lenis = null;

	const bind = () => {
		previousScrollY = window.scrollY;

		if (import.meta.client) lenis = useLenis();

		if (lenis) lenis.on('scroll', handleScroll);
		else window.addEventListener('scroll', handleScroll, { passive: true });
	};

	const unbind = () => {
		lenis?.off('scroll', handleScroll);
		window.removeEventListener('scroll', handleScroll, { passive: true });
	};

	return {
		isVisible,
		show,
		hide,
		bind,
		unbind,
	};
}
