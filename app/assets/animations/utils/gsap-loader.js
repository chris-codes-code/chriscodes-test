import gsap from 'gsap';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

let gsapContext = null;

const getGSAP = () => {
	if (gsapContext) return gsapContext;

	if (typeof window !== 'undefined') {
		gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);
	}

	gsapContext = {
		DrawSVGPlugin,
		gsap,
		ScrollTrigger,
		SplitText,
	};

	return gsapContext;
};

export { getGSAP };
