export function useModal() {
	const headerPanel = useState('header-panel', () => null);
	const workEntries = useState('modal-work-entries', () => []);
	const workIndex = useState('modal-work-index', () => -1);
	const masonryItem = useState('modal-masonry-item', () => null);

	const workEntry = computed(() => {
		if (workIndex.value < 0) return null;
		return workEntries.value[workIndex.value] ?? null;
	});

	const workTotal = computed(() => workEntries.value.length);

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

	const clearWork = () => {
		workEntries.value = [];
		workIndex.value = -1;
	};

	const openWork = (entry, entries = null) => {
		if (workEntry.value) return;

		masonryItem.value = null;

		const list = Array.isArray(entries) && entries.length ? entries : entry ? [entry] : [];
		const index = entry ? list.indexOf(entry) : 0;

		workEntries.value = list;
		workIndex.value = index >= 0 ? index : 0;
	};

	const setWorkIndex = (index) => {
		if (index < 0 || index >= workEntries.value.length) return;
		workIndex.value = index;
	};

	const closeWork = () => {
		clearWork();
	};

	const openMasonry = (item) => {
		if (masonryItem.value) return;

		clearWork();
		masonryItem.value = item;
	};

	const closeMasonry = () => {
		masonryItem.value = null;
	};

	const closeAll = () => {
		setHeaderPanel(null);
		clearWork();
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
		setWorkIndex,
		toggleContact,
		toggleMenu,
		workEntries,
		workEntry,
		workIndex,
		workTotal,
	};
}
