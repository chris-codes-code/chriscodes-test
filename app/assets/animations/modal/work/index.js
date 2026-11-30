import { getGSAP } from '~/assets/animations/utils/gsap-loader';

const duration = 0.3;
const ease = 'sine.inOut';

const getElements = (el) => ({
	categoryItems: el.querySelectorAll('.UIModalWork__detail-category'),
	description: el.querySelector('.UIModalWork__detail-description'),
	image: el.querySelector('.UIModalWork__detail-media'),
	keynotes: el.querySelector('.UIModalWork__detail-keynotes'),
	title: el.querySelector('.UIModalWork__detail-header'),
});

const projectBeforeEnter = (el, direction) => {
	const { gsap } = getGSAP();
	const { categoryItems, description, image, keynotes, title } = getElements(el);
	const enterX = direction === 'next' ? 5 : -5;

	if (title) gsap.set(title, { opacity: 0, y: -5, x: 0 });
	if (categoryItems.length) gsap.set(categoryItems, { opacity: 0 });
	if (image) gsap.set(image, { opacity: 0, x: enterX, scale: 1 });
	if (keynotes) gsap.set(keynotes, { opacity: 0, x: 0 });
	if (description) gsap.set(description, { opacity: 0, y: 5, x: 0 });
};

const projectEnter = (el, done) => {
	const { gsap } = getGSAP();
	const { categoryItems, description, image, keynotes, title } = getElements(el);
	const n = categoryItems.length;
	const categorySpan = duration * 2;
	const step = n > 1 ? categorySpan / (n + 2) : 0;

	const tl = gsap.timeline({
		onComplete: done,
	});

	if (title) {
		tl.to(
			title,
			{
				opacity: 1,
				y: 0,
				duration,
				ease,
			},
			0,
		);
	}

	if (n) {
		Array.from(categoryItems).forEach((item, index) => {
			const delay = step * index;

			tl.to(
				item,
				{
					opacity: 1,
					duration: categorySpan - delay,
					ease,
				},
				delay,
			);
		});
	}

	if (keynotes) {
		tl.to(
			keynotes,
			{
				opacity: 1,
				x: 0,
				duration,
				ease,
			},
			duration,
		);
	}

	if (image) {
		tl.to(
			image,
			{
				opacity: 1,
				x: 0,
				duration,
				ease,
			},
			duration,
		);
	}

	if (description) {
		tl.to(
			description,
			{
				opacity: 1,
				y: 0,
				duration,
				ease,
			},
			duration,
		);
	}
};

const projectLeave = (el, done, direction) => {
	const { gsap } = getGSAP();
	const { description, image, keynotes, title } = getElements(el);
	const leaveX = direction === 'next' ? -5 : 5;

	const tl = gsap.timeline({
		defaults: { ease, duration },
		onComplete: done,
	});

	if (image) {
		tl.to(image, { scale: 0.95, opacity: 0 }, 0);
	}

	if (title) {
		tl.to(title, { x: leaveX, opacity: 0 }, 0);
	}

	if (description) {
		tl.to(description, { x: leaveX, opacity: 0 }, 0);
	}

	if (keynotes) {
		tl.to(keynotes, { opacity: 0 }, 0);
	}

	if (!image && !title && !description && !keynotes) {
		done();
	}
};

export { duration, ease, projectBeforeEnter, projectEnter, projectLeave };
