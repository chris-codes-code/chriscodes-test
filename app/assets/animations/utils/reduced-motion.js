const prefersReducedMotion = () => {
	if (typeof window === 'undefined') return true;

	return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Touch / phone-first devices — coarse pointer OR no hover (covers most phones + DevTools).
const prefersNativeScroll = () => {
	if (typeof window === 'undefined') return true;

	return window.matchMedia('(pointer: coarse), (hover: none)').matches;
};

export { prefersNativeScroll, prefersReducedMotion };
