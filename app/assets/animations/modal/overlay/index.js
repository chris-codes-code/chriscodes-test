import { config } from '~/assets/animations/config';
import { createElementInstanceStore } from '~/assets/animations/utils/create-element-instance-store.js';
import { getGSAP } from '~/assets/animations/utils/gsap-loader';
import { lockBodyScroll, unlockBodyScroll } from '~/assets/animations/utils/body-scroll-lock';

const { deleteInstance, getInstance, setInstance } = createElementInstanceStore();

const tween = {
	duration: config.duration.secondary,
	ease: config.ease.secondary,
};

const fromScale = 0.98;

const getElements = (modal) => ({
	overlay: modal.querySelector('.ModalOverlay__overlay'),
	tray: modal.querySelector('.ModalOverlay__tray'),
});

const ensureInstance = (modal) => {
	let instance = getInstance(modal);

	if (!instance) {
		const { gsap } = getGSAP();
		instance = { context: gsap.context(() => {}, modal), pendingDone: null, timeline: null };
		setInstance(modal, instance);
	}

	return instance;
};

const finishPending = (instance) => {
	const pendingDone = instance.pendingDone;
	instance.pendingDone = null;
	instance.timeline?.kill();
	instance.timeline = null;
	pendingDone?.();
};

const runAnimation = (modal, done, { after, animate, before }) => {
	before?.();

	const { gsap } = getGSAP();
	const instance = ensureInstance(modal);

	finishPending(instance);
	instance.pendingDone = done;

	instance.context.add(() => {
		instance.timeline = gsap.timeline({
			onComplete: () => {
				instance.timeline = null;
				instance.pendingDone = null;
				after?.();
				done();
			},
		});

		animate({
			elements: getElements(modal),
			timeline: instance.timeline,
		});
	});
};

const animateModalOverlay = {
	beforeEnter: (modal) => {
		if (!modal) return;

		lockBodyScroll();

		const { gsap } = getGSAP();
		gsap.ticker.wake();
		const instance = ensureInstance(modal);
		const { overlay, tray } = getElements(modal);

		instance.context.add(() => {
			gsap.set(overlay, { opacity: 0 });
			gsap.set(tray, { opacity: 0, scale: fromScale, transformOrigin: '50% 50%' });
		});
	},

	onEnter: (modal, done, callbacks = {}) => {
		runAnimation(modal, done, {
			after: () => callbacks.afterEnter?.(),
			animate: ({ elements, timeline }) => {
				const { overlay, tray } = elements;

				timeline.to(overlay, { opacity: 1, ...tween }).to(tray, { opacity: 1, scale: 1, ...tween }, '<');
			},
			before: () => callbacks.onEnter?.(),
		});
	},

	onLeave: (modal, done, callbacks = {}) => {
		if (!modal) {
			callbacks.onLeave?.();
			callbacks.afterLeave?.();
			done();
			return;
		}

		runAnimation(modal, done, {
			after: () => callbacks.afterLeave?.(),
			animate: ({ elements, timeline }) => {
				const { overlay, tray } = elements;

				timeline.to(overlay, { opacity: 0, ...tween }).to(tray, { opacity: 0, scale: fromScale, ...tween }, '<');
			},
			before: () => callbacks.onLeave?.(),
		});
	},

	cleanup: (modal) => {
		if (!modal) return;

		const instance = getInstance(modal);
		if (instance) finishPending(instance);
		instance?.context?.revert();
		deleteInstance(modal);
		unlockBodyScroll();
	},
};

export { animateModalOverlay };
