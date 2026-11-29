import { config } from '~/assets/animations/config';
import { createElementInstanceStore } from '~/assets/animations/utils/create-element-instance-store.js';
import { getGSAP } from '~/assets/animations/utils/gsap-loader';

const { deleteInstance, getInstance, setInstance } = createElementInstanceStore();

const getElements = (root) => ({
	primary: root.querySelector('.HeroScroller__container--primary'),
	secondary: root.querySelector('.HeroScroller__container--secondary'),
	wash: root.querySelector('.StylePageWash'),
});

const getTickerDirection = (container) =>
	container?.querySelector('.StyleTicker--right') ? 'right' : 'left';

const ensureInstance = (root) => {
	let instance = getInstance(root);

	if (!instance) {
		const { gsap } = getGSAP();
		instance = { context: gsap.context(() => {}, root), timeline: null };
		setInstance(root, instance);
	}

	return instance;
};

const animateLandingIntro = {
	init(root) {
		if (!root || getInstance(root)) return;

		const { gsap, ScrollTrigger } = getGSAP();
		const { primary, secondary, wash } = getElements(root);
		const titles = [primary, secondary].filter(Boolean);
		if (!titles.length) return;

		const instance = ensureInstance(root);

		instance.context.add(() => {
			if (wash) {
				gsap.set(wash, { autoAlpha: 0 });
			}

			titles.forEach((target) => {
				const direction = getTickerDirection(target);
				const fromX = direction === 'right' ? -10 : 10;

				gsap.set(target, {
					autoAlpha: 0,
					xPercent: fromX,
					filter: 'blur(12px)',
					clipPath: 'inset(28% 0 28% 0)',
				});
			});

			instance.timeline = gsap.timeline({
				defaults: {
					ease: config.ease.intro,
				},
			});

			if (wash) {
				instance.timeline.to(
					wash,
					{
						autoAlpha: 1,
						duration: config.duration.intro * 0.9,
						ease: 'power1.out',
					},
					config.intro.washDelay,
				);
			}

			titles.forEach((target, index) => {
				instance.timeline.to(
					target,
					{
						autoAlpha: 1,
						xPercent: 0,
						filter: 'blur(0px)',
						clipPath: 'inset(0% 0 0% 0)',
						duration: config.duration.intro,
					},
					config.intro.titleDelay + index * config.intro.secondaryDelay,
				);
			});

			gsap.fromTo(
				root,
				{
					opacity: 1,
					scale: 1,
				},
				{
					opacity: 0.35,
					scale: 0.97,
					ease: 'none',
					scrollTrigger: {
						trigger: root,
						start: 'top top',
						end: 'bottom top',
						scrub: 0.6,
						invalidateOnRefresh: true,
					},
				},
			);

			ScrollTrigger.refresh();
		});
	},

	cleanup(root) {
		if (!root) return;

		const instance = getInstance(root);
		if (!instance) return;

		instance.timeline?.kill();
		instance.context?.revert();
		deleteInstance(root);
	},
};

export { animateLandingIntro };
