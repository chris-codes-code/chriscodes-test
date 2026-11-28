let activeScrollLocks = 0;

const isBodyScrollLocked = () => activeScrollLocks > 0;

const lockBodyScroll = () => {
	if (!import.meta.client) return;

	activeScrollLocks += 1;

	if (activeScrollLocks !== 1) return;

	document.documentElement.style.overflow = 'hidden';
};

const unlockBodyScroll = () => {
	if (!import.meta.client) return;

	activeScrollLocks = Math.max(0, activeScrollLocks - 1);

	if (activeScrollLocks !== 0) return;

	document.documentElement.style.overflow = '';
};

export { isBodyScrollLocked, lockBodyScroll, unlockBodyScroll };
