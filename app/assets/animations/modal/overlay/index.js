import { config } from '~/assets/animations/config';
import { createElementInstanceStore } from '~/assets/animations/utils/create-element-instance-store.js';
import { getGSAP } from '~/assets/animations/utils/gsap-loader';
// import { lockBodyScroll, unlockBodyScroll } from '~/assets/animations/utils/body-scroll-lock';

const { deleteInstance, getInstance, setInstance } = createElementInstanceStore();

const SHELL_OPEN_CLASS = 'ModalOverlay__shell--open';
const SHELL_SPRING_DURATION = 0.65;

const getElements = (modal) => ({
	overlay: modal.querySelector('.ModalOverlay__overlay'),
	shell: modal.querySelector('.ModalOverlay__shell'),
	content: modal.querySelector('.ModalOverlay__reveal'),
});

const ensureInstance = (modal) => {
	let instance = getInstance(modal);

	if (!instance) {
		const { gsap } = getGSAP();
		instance = { context: gsap.context(() => {}, modal), timeline: null };
		setInstance(modal, instance);
	}

	return instance;
};

const runAnimation = (modal, done, { after, animate, before }) => {
	before?.();

	const { gsap } = getGSAP();
	const instance = ensureInstance(modal);

	instance.timeline?.kill();
	instance.timeline = null;

	instance.context.add(() => {
		instance.timeline = gsap.timeline({
			onComplete: () => {
				instance.timeline = null;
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

		const { gsap } = getGSAP();
		const instance = ensureInstance(modal);
		const { overlay, shell, content } = getElements(modal);

		shell?.classList.remove(SHELL_OPEN_CLASS);

		instance.context.add(() => {
			gsap.set(overlay, { opacity: 0 });
			gsap.set(shell, { clearProps: 'transform,opacity,scale' });
			gsap.set(content, { opacity: 0 });
		});

		// requestAnimationFrame(lockBodyScroll);
	},

	onEnter: (modal, done, callbacks = {}) => {
		runAnimation(modal, done, {
			after: () => callbacks.afterEnter?.(),
			animate: ({ elements, timeline }) => {
				const { overlay, shell, content } = elements;

				timeline
					.to(
						overlay,
						{
							opacity: 1,
							duration: 0.55,
							ease: config.ease.primary,
						},
						0,
					)
					.call(() => {
						shell?.classList.add(SHELL_OPEN_CLASS);
					}, null, 0.12)
					.to(
						content,
						{
							opacity: 1,
							duration: 0.7,
							ease: config.ease.primary,
						},
						0.38,
					)
					.to({}, { duration: SHELL_SPRING_DURATION }, 0.12);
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
				const { overlay, shell, content } = elements;
				const leave = {
					duration: 0.32,
					ease: config.ease.outro,
				};

				// Disable CSS spring so leave stays locked to the overlay fade.
				if (shell) shell.style.transition = 'none';

				timeline
					.to(content, { opacity: 0, ...leave }, 0)
					.to(shell, { opacity: 0, scale: 0.96, ...leave }, 0)
					.to(overlay, { opacity: 0, ...leave }, 0)
					.add(() => {
						shell?.classList.remove(SHELL_OPEN_CLASS);
						if (shell) shell.style.transition = '';
					});
			},
			before: () => callbacks.onLeave?.(),
		});
	},

	cleanup: (modal) => {
		if (!modal) return;

		getElements(modal).shell?.classList.remove(SHELL_OPEN_CLASS);
		getInstance(modal)?.context?.revert();
		deleteInstance(modal);
		// unlockBodyScroll();
	},
};

export { animateModalOverlay };
