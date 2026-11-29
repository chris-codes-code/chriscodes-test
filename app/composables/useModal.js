export function useModal() {
	const headerPanel = useState('header-panel', () => null);
	const overlayOpenCount = useState('modal-overlay-open-count', () => 0);

	const isHeaderPanelOpen = computed(() => Boolean(headerPanel.value));
	const isMenuOpen = computed(() => headerPanel.value === 'menu');
	const isContactOpen = computed(() => headerPanel.value === 'contact');
	const isOverlayOpen = computed(() => overlayOpenCount.value > 0);
	const isPagePaused = computed(() => isOverlayOpen.value);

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

	const registerOverlayOpen = () => {
		overlayOpenCount.value += 1;
	};

	const registerOverlayClose = () => {
		overlayOpenCount.value = Math.max(0, overlayOpenCount.value - 1);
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
		registerOverlayClose,
		registerOverlayOpen,
		setContactOpen,
		setHeaderPanel,
		setMenuOpen,
		toggleContact,
		toggleMenu,
	};
}
