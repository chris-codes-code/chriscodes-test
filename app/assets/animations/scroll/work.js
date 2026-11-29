import { config } from '~/assets/animations/config';
import { createElementInstanceStore } from '~/assets/animations/utils/create-element-instance-store.js';
import { getGSAP } from '~/assets/animations/utils/gsap-loader';
import { scrollTriggerConfig } from '~/assets/animations/utils/scroll-reveal.js';

const { deleteInstance, getInstance, setInstance } = createElementInstanceStore();

const rowsOf = (root) => root.querySelectorAll('.ContentWork__entries');

const from = {
	opacity: 0,
	y: 75,
	scale: 0.95,
	transformOrigin: '50% 80%',
	filter: 'blur(10px)',
};

const to = {
	opacity: 1,
	y: 0,
	scale: 1,
	filter: 'blur(0px)',
};

const ensureInstance = (root) => {
	let instance = getInstance(root);

	if (!instance) {
		const { gsap } = getGSAP();
		instance = { context: gsap.context(() => {}, root) };
		setInstance(root, instance);
	}

	return instance;
};

const animateContentWork = {
	init(root) {
		if (!root || getInstance(root)) return;

		const rows = rowsOf(root);
		if (!rows.length) return;

		const { gsap } = getGSAP();
		const instance = ensureInstance(root);

		instance.context.add(() => {
			gsap.set(rows, from);
			gsap.to(rows, {
				...to,
				duration: config.duration.reveal,
				ease: config.ease.reveal,
				stagger: 0.14,
				scrollTrigger: scrollTriggerConfig(root),
			});
		});
	},

	cleanup(root) {
		if (!root) return;

		getInstance(root)?.context?.revert();
		deleteInstance(root);
	},
};

export { animateContentWork };
