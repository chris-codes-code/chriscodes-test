const CHARSET = 'CREATE*CODE*REPEAT*<>{};/\\|+-=#';

const INK_LIGHT = {
	ink: [255, 255, 255, 0.22],
	inkHot: [255, 255, 255, 0.44],
};

const INK_DARK = {
	ink: [20, 20, 20, 0.2],
	inkHot: [20, 20, 20, 0.4],
};

const THEME = {
	dark: INK_LIGHT,
	light: INK_DARK,
	red: INK_LIGHT,
	orange: INK_LIGHT,
	yellow: {
		ink: [0, 0, 0, 0.22],
		inkHot: [0, 0, 0, 0.42],
	},
	green: INK_LIGHT,
	blue: INK_LIGHT,
	purple: INK_LIGHT,
	pink: INK_LIGHT,
};

const THEME_BLEND_MS = 500;

const toRgba = ([r, g, b, a]) => `rgba(${r}, ${g}, ${b}, ${a})`;

const lerp = (from, to, t) => from + (to - from) * t;

const lerpColor = (from, to, t) => [
	lerp(from[0], to[0], t),
	lerp(from[1], to[1], t),
	lerp(from[2], to[2], t),
	lerp(from[3], to[3], t),
];

export function createHeaderGlyphs(canvas, { getTheme = () => 'dark', getContainer = () => canvas } = {}) {
	let disposed = false;
	let visible = true;
	let paused = false;
	let width = 0;
	let height = 0;
	let cols = 0;
	let rows = 0;
	let cell = 11;
	let dpr = 1;
	let scroll = window.scrollY || 0;
	let scrollVel = 0;
	let lastScroll = scroll;
	let raf = 0;
	let lastFrameAt = 0;
	let left = 0;
	let top = 0;
	let themeBlend = 1;
	let themeBlendFrom = 0;

	const ctx = canvas.getContext('2d', { alpha: true });
	const mouse = { x: -9999, y: -9999 };
	const mouseTarget = { x: -9999, y: -9999 };

	let fromTheme = { ...(THEME[getTheme()] || THEME.dark) };
	let toTheme = { ...fromTheme };
	let ink = [...fromTheme.ink];
	let inkHot = [...fromTheme.inkHot];

	const applyThemeTarget = () => {
		fromTheme = {
			ink: [...ink],
			inkHot: [...inkHot],
		};
		toTheme = { ...(THEME[getTheme()] || THEME.dark) };
		themeBlendFrom = performance.now();
		themeBlend = 0;
	};

	const updateThemeColors = (now) => {
		if (themeBlend >= 1) return;

		themeBlend = Math.min(1, (now - themeBlendFrom) / THEME_BLEND_MS);
		const eased = 1 - (1 - themeBlend) ** 2;
		ink = lerpColor(fromTheme.ink, toTheme.ink, eased);
		inkHot = lerpColor(fromTheme.inkHot, toTheme.inkHot, eased);
	};

	const resize = () => {
		const container = getContainer() || canvas;
		const bounds = container.getBoundingClientRect();

		dpr = Math.min(window.devicePixelRatio || 1, 1.5);
		width = Math.max(Math.round(bounds.width), 1);
		height = Math.max(Math.round(bounds.height), 1);
		left = bounds.left;
		top = bounds.top;
		cell = height < 80 ? 10 : height < 400 ? 14 : 17;
		cols = Math.ceil(width / cell) + 1;
		rows = Math.ceil(height / cell) + 1;
		canvas.width = Math.floor(width * dpr);
		canvas.height = Math.floor(height * dpr);
		canvas.style.width = `${width}px`;
		canvas.style.height = `${height}px`;
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	};

	const onPointerMove = (event) => {
		mouseTarget.x = event.clientX - left;
		mouseTarget.y = event.clientY - top;
	};

	const onPointerLeave = () => {
		mouseTarget.x = -9999;
		mouseTarget.y = -9999;
	};

	const onScroll = () => {
		scroll = window.scrollY || 0;
		resize();
	};

	const draw = (now = performance.now()) => {
		const delta = Math.min((now - lastFrameAt) / 1000, 0.05) || 0.016;
		lastFrameAt = now;
		const time = now * 0.001;

		updateThemeColors(now);

		mouse.x += (mouseTarget.x - mouse.x) * (1 - Math.exp(-delta * 12));
		mouse.y += (mouseTarget.y - mouse.y) * (1 - Math.exp(-delta * 12));

		const nextScrollVel = scroll - lastScroll;
		scrollVel += (nextScrollVel - scrollVel) * 0.2;
		lastScroll = scroll;

		const drift = scroll * 0.06 + time * 0.7;
		const flow = scrollVel * 0.1;
		const radius = Math.min(width, height) * 0.42;
		const radiusSq = radius * radius;

		ctx.clearRect(0, 0, width, height);
		ctx.font = `600 ${Math.floor(cell * 0.78)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';

		for (let row = 0; row < rows; row += 1) {
			const baseY = row * cell + cell * 0.5;
			const y = baseY + Math.sin(row * 0.45 + drift * 0.1) * 1.2 + flow * 0.25;

			for (let col = 0; col < cols; col += 1) {
				const baseX = col * cell + cell * 0.5;
				const dx = baseX - mouse.x;
				const dy = baseY - mouse.y;
				const distSq = dx * dx + dy * dy;
				const raw = distSq < radiusSq ? 1 - distSq / radiusSq : 0;
				// Smoothstep keeps the rim soft instead of a hard ring.
				const influence = raw * raw * (3 - 2 * raw);
				const influenceSoft = influence * influence;
				const influenceHard = influenceSoft * influence;

				const x = baseX + dx * influenceHard * 0.26 + Math.sin(col * 0.5 + drift) * 0.5;
				const charIndex = (col + row * 3 + Math.floor(drift + row * 0.2)) % CHARSET.length;
				const glyph = CHARSET[charIndex < 0 ? CHARSET.length + charIndex : charIndex];

				ctx.globalAlpha = 1;
				ctx.fillStyle = toRgba(lerpColor(ink, inkHot, influenceSoft * 0.75));

				ctx.fillText(glyph, x, y + dy * influenceHard * 0.14);
			}
		}
	};

	const tick = (time) => {
		if (disposed || !visible || paused) {
			raf = 0;
			return;
		}

		draw(time);
		raf = window.requestAnimationFrame(tick);
	};

	const setLoop = (enabled) => {
		if (enabled && !raf) {
			lastFrameAt = performance.now();
			raf = window.requestAnimationFrame(tick);
			return;
		}

		if (!enabled && raf) {
			window.cancelAnimationFrame(raf);
			raf = 0;
		}
	};

	const onVisibility = () => {
		visible = document.visibilityState !== 'hidden';
		setLoop(visible && !paused);
	};

	resize();
	draw();

	const resizeObserver = new ResizeObserver(() => {
		resize();
		if (!raf) draw();
	});
	resizeObserver.observe(getContainer() || canvas);

	window.addEventListener('pointermove', onPointerMove, { passive: true });
	window.addEventListener('pointerleave', onPointerLeave, { passive: true });
	window.addEventListener('scroll', onScroll, { passive: true });
	window.addEventListener('resize', resize, { passive: true });
	document.addEventListener('visibilitychange', onVisibility);
	setLoop(true);

	return {
		setPaused(value) {
			paused = Boolean(value);
			setLoop(visible && !paused);
		},
		setTheme() {
			applyThemeTarget();
			if (!raf) {
				const now = performance.now();
				const step = () => {
					if (disposed) return;
					draw(performance.now());
					if (themeBlend < 1) requestAnimationFrame(step);
				};
				themeBlendFrom = now;
				step();
			}
		},
		destroy() {
			disposed = true;
			setLoop(false);
			resizeObserver.disconnect();
			window.removeEventListener('pointermove', onPointerMove);
			window.removeEventListener('pointerleave', onPointerLeave);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', resize);
			document.removeEventListener('visibilitychange', onVisibility);
		},
	};
}
