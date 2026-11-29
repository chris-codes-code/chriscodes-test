let activeScrollLocks = 0;

const isBodyScrollLocked = () => activeScrollLocks > 0;

const lockBodyScroll = () => {
	if (!import.meta.client) return;

	activeScrollLocks += 1;
	document.body.style.overflow = 'hidden';
};

const unlockBodyScroll = () => {
	if (!import.meta.client) return;

	activeScrollLocks = Math.max(0, activeScrollLocks - 1);

	if (activeScrollLocks === 0) {
		document.body.style.overflow = '';
	}
};

export { isBodyScrollLocked, lockBodyScroll, unlockBodyScroll };
