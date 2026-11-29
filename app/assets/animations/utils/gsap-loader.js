import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

let gsapContext = null;

const getGSAP = () => {
	if (gsapContext) return gsapContext;

	if (typeof window !== 'undefined') {
		gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, DrawSVGPlugin);
		// Matches --transition-spring (CSS linear() with slight overshoot).
		CustomEase.create(
			'transitionSpring',
			'M0,0 C0.05,0.1 0.14,0.54 0.25,0.72 0.315,0.85 0.38,0.94 0.42,0.97 0.46,0.99 0.5,1.015 0.55,1.017 0.64,1.015 0.8,1.005 1,1',
		);
	}

	gsapContext = {
		CustomEase,
		DrawSVGPlugin,
		gsap,
		ScrollTrigger,
		SplitText,
	};

	return gsapContext;
};

export { getGSAP };
