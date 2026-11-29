export function useModal() {
	const headerPanel = useState('header-panel', () => null);
	const workEntry = useState('modal-work-entry', () => null);
	const masonryItem = useState('modal-masonry-item', () => null);

	const isHeaderPanelOpen = computed(() => Boolean(headerPanel.value));
	const isMenuOpen = computed(() => headerPanel.value === 'menu');
	const isContactOpen = computed(() => headerPanel.value === 'contact');
	const isWorkOpen = computed(() => Boolean(workEntry.value));
	const isMasonryOpen = computed(() => Boolean(masonryItem.value));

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

	const openWork = (entry) => {
		if (workEntry.value) return;

		masonryItem.value = null;
		workEntry.value = entry;
	};

	const closeWork = () => {
		workEntry.value = null;
	};

	const openMasonry = (item) => {
		if (masonryItem.value) return;

		workEntry.value = null;
		masonryItem.value = item;
	};

	const closeMasonry = () => {
		masonryItem.value = null;
	};

	const closeAll = () => {
		setHeaderPanel(null);
		workEntry.value = null;
		masonryItem.value = null;
	};

	return {
		closeAll,
		closeMasonry,
		closeWork,
		headerPanel,
		isContactOpen,
		isHeaderPanelOpen,
		isMasonryOpen,
		isMenuOpen,
		isWorkOpen,
		masonryItem,
		openContact,
		openMasonry,
		openMenu,
		openWork,
		setContactOpen,
		setHeaderPanel,
		setMenuOpen,
		toggleContact,
		toggleMenu,
		workEntry,
	};
}
