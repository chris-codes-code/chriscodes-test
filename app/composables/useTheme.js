const THEME_COOKIE = 'theme';

export const THEME_OPTIONS = [
	{
		id: 'dark',
		label: 'Dark',
		swatch: '#141414',
		ink: '#ffffff',
	},
	{
		id: 'light',
		label: 'Light',
		swatch: '#ffffff',
		ink: '#141414',
	},
	{
		id: 'blue',
		label: 'Blue',
		swatch: '#0a2463',
		ink: '#ffffff',
	},
	{
		id: 'yellow',
		label: 'Yellow',
		swatch: '#dfff4f',
		ink: '#000000',
	},
	{
		id: 'red',
		label: 'Red',
		swatch: '#c1121f',
		ink: '#ffffff',
	},
];

const THEMES = THEME_OPTIONS.map((option) => option.id);

const DARKISH_THEMES = new Set(['dark', 'blue', 'red']);

const getDefaultTheme = () => 'dark';

const applyThemeTransition = () => {
	if (!import.meta.client) return;

	const body = document.body;
	body.classList.add('is-theme-transitioning');

	const onEnd = (event) => {
		if (event.target !== body || event.propertyName !== 'background-color') return;

		body.classList.remove('is-theme-transitioning');
		body.removeEventListener('transitionend', onEnd);
	};

	body.addEventListener('transitionend', onEnd);
};

export function useTheme() {
	const theme = useCookie(THEME_COOKIE, {
		default: getDefaultTheme,
		maxAge: 60 * 60 * 24 * 365,
		path: '/',
		sameSite: 'lax',
		secure: !import.meta.dev,
	});

	if (!THEMES.includes(theme.value)) theme.value = 'dark';

	const isDarkish = computed(() => DARKISH_THEMES.has(theme.value));
	const isLightish = computed(() => !isDarkish.value);

	const setTheme = (next) => {
		if (!THEMES.includes(next) || next === theme.value) return;

		applyThemeTransition();
		theme.value = next;
	};

	const toggleTheme = () => {
		setTheme(isDarkish.value ? 'light' : 'dark');
	};

	return {
		theme,
		themes: THEME_OPTIONS,
		isDarkish,
		isLightish,
		setTheme,
		toggleTheme,
	};
}
