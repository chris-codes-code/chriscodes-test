export function useModal() {
	const headerPanel = useState('header-panel', () => null);
	const overlayOpenCount = useState('modal-overlay-open-count', () => 0);
	const pagePausedForOverlay = useState('page-paused-for-overlay', () => false);

	const isHeaderPanelOpen = computed(() => Boolean(headerPanel.value));
	const isMenuOpen = computed(() => headerPanel.value === 'menu');
	const isContactOpen = computed(() => headerPanel.value === 'contact');
	const isOverlayOpen = computed(() => overlayOpenCount.value > 0);
	const isPagePaused = computed(() => pagePausedForOverlay.value || isOverlayOpen.value);

	const setHeaderPanel = (value) => {
		headerPanel.value = value;
	};

	const openMenu = () => setHeaderPanel('menu');
	const openContact = () => setHeaderPanel('contact');

	const setMenuOpen = (value) => {
		setHeaderPanel(value ? 'menu' : null);
	};

	const setContactOpen = (value) => {
		setHeaderPanel(value ? 'contact' : null);
	};

	const toggleMenu = () => {
		setHeaderPanel(headerPanel.value === 'menu' ? null : 'menu');
	};

	const toggleContact = () => {
		setHeaderPanel(headerPanel.value === 'contact' ? null : 'contact');
	};

	const closeAll = () => {
		setHeaderPanel(null);
	};

	const prepareOverlayOpen = () => {
		pagePausedForOverlay.value = true;
	};

	const registerOverlayOpen = () => {
		overlayOpenCount.value += 1;
		pagePausedForOverlay.value = false;
	};

	const registerOverlayClose = () => {
		overlayOpenCount.value = Math.max(0, overlayOpenCount.value - 1);
		if (overlayOpenCount.value === 0) pagePausedForOverlay.value = false;
	};

	const openOverlayAfterPause = (open) => {
		prepareOverlayOpen();

		return nextTick().then(
			() =>
				new Promise((resolve) => {
					requestAnimationFrame(() => {
						open();
						resolve();
					});
				}),
		);
	};

	return {
		closeAll,
		headerPanel,
		isContactOpen,
		isHeaderPanelOpen,
		isMenuOpen,
		isOverlayOpen,
		isPagePaused,
		openContact,
		openMenu,
		openOverlayAfterPause,
		prepareOverlayOpen,
		registerOverlayClose,
		registerOverlayOpen,
		setContactOpen,
		setHeaderPanel,
		setMenuOpen,
		toggleContact,
		toggleMenu,
	};
}
