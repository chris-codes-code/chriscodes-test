import {
	getIsAnchorScrolling,
	onAnchorScrollingChange,
} from '~/assets/animations/utils/anchor-scroll-state';
import { prefersNativeScroll } from '~/assets/animations/utils/reduced-motion';

export const coreHeaderContext = Symbol('coreHeaderContext');

export function useCoreHeader() {
	const isSnap = ref(false);
	const isAnchorScrolling = ref(getIsAnchorScrolling());
	const { isHeaderPanelOpen } = useModal();
	// Touch: keep header always visible — show/hide was janking mobile scroll.
	const hideOnScroll = !prefersNativeScroll();

	const { isVisible, show, bind, unbind } = useScrollVisibility({
		getActivationDistance: () => 40,
		showThreshold: 50,
		isActive: () => !isHeaderPanelOpen.value && !isAnchorScrolling.value,
		onShow: () => {
			isSnap.value = false;
		},
		onHide: ({ snap }) => {
			isSnap.value = snap;
		},
	});

	provide(coreHeaderContext, {
		isVisible,
		isSnap,
		show,
	});

	watch(isHeaderPanelOpen, (isOpen) => {
		if (isOpen) show({ snap: true });
	});

	watch(isAnchorScrolling, (scrolling) => {
		if (scrolling) show({ snap: true });
	});

	onMounted(() => {
		if (hideOnScroll) bind();

		const stopWatchingAnchorScroll = onAnchorScrollingChange((value) => {
			isAnchorScrolling.value = value;
		});

		onUnmounted(stopWatchingAnchorScroll);
	});

	onUnmounted(() => {
		if (hideOnScroll) unbind();
	});

	return {
		isVisible,
		isSnap,
		show,
	};
}

export function useCoreHeaderContext() {
	return inject(coreHeaderContext, {
		isVisible: ref(true),
		isSnap: ref(false),
		show: () => {},
	});
}
