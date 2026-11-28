<script setup>
	import FormInputCheckbox from './Checkbox.vue';
	import FormInputConsent from './Consent.vue';
	import FormInputDate from './Date.vue';
	import FormInputSelect from './Select.vue';
	import FormInputText from './Text.vue';
	import FormInputTextarea from './Textarea.vue';

	const props = defineProps({
		disabled: {
			default: false,
			type: Boolean,
		},
		formSubmissionAttempt: {
			default: 0,
			type: Number,
		},
		input: {
			required: true,
			type: Object,
		},
		width: {
			default: 'full',
			type: String,
			validator: (value) => ['full', 'half'].includes(value),
		},
	});

	const id = `form-input-${useId()}`;

	const emit = defineEmits(['input', 'update:input']);

	const updateFormInput = inject('updateFormInput');

	const fieldComponent = computed(() => {
		const { type } = props.input;

		if (type === 'checkbox') return FormInputCheckbox;
		if (type === 'consent') return FormInputConsent;
		if (type === 'date') return FormInputDate;
		if (type === 'select') return FormInputSelect;
		if (type === 'textarea') return FormInputTextarea;

		return FormInputText;
	});

	const isCheckboxGroup = computed(() => props.input.type === 'checkbox' && props.input.options?.length);
	const isConsent = computed(() => props.input.type === 'consent');

	const onUpdate = (value) => {
		emit('input', value);
		updateFormInput(props.input.name, value, { validate: props.formSubmissionAttempt > 0 });
	};
</script>

<template>
	<div
		:class="{
			FormInput: true,
			[`FormInput--width-${input.width}`]: input.width,
			'FormInput--hidden': input.hidden,
		}"
	>
		<component
			:is="isCheckboxGroup || isConsent ? 'span' : 'label'"
			v-if="input.label && !input.honeypot"
			:class="{
				FormInput__label: true,
				[`FormInput__label--${input.type}`]: input.type,
			}"
			:for="isCheckboxGroup || isConsent ? undefined : id"
		>
			{{ input.label }}

			<transition name="fade-fast">
				<span
					v-if="input.errorMessage"
					class="FormInput__error-message"
				>
					{{ input.errorMessage }}
				</span>
			</transition>
		</component>

		<div
			:class="{
				'FormInput__input-wrapper': true,
				'FormInput__input-wrapper--checkbox': input.type === 'checkbox',
				'FormInput__input-wrapper--consent': input.type === 'consent',
				'FormInput__input-wrapper--date': input.type === 'date',
				'FormInput__input-wrapper--select': input.type === 'select',
			}"
		>
			<component
				:is="fieldComponent"
				:id="id"
				:disabled="disabled"
				:input="input"
				@update="onUpdate"
			/>
		</div>
	</div>
</template>

<style>
	@import '~/assets/layout/css/media-queries.css';

	.FormInput {
		--form-input-width: 100%;
		--form-input-border-color: rgba(var(--theme-ink-rgb), 0.05);
		--form-input-border-color-focus: rgba(var(--theme-ink-rgb), 0.15);
		--form-input-hover: rgba(var(--theme-ink-rgb), 0.05);
		--form-input-radius: 16px;

		&--width-half {
			@media (--screen-desktop) {
				--form-input-width: 50%;
			}
		}

		&--hidden {
			display: none;
		}

		font: var(--font-body);
		width: var(--form-input-width);
		padding-top: var(--form-gap-y);
		padding-left: var(--form-gap-x);
		text-align: left;

		&__label {
			display: block;
			padding-bottom: var(--space-sm);
			pointer-events: all;
			cursor: default;
			color: currentColor;
			font-family: var(--font-family-primary);
			font-size: 13px;
			line-height: 1;
			white-space: nowrap;
			transition: color var(--theme-color-ease);

			&:is(label) {
				cursor: pointer;
			}
		}

		&__error-message {
			grid-area: end;
			color: rgba(var(--theme-ink-rgb), 0.5);
			transition: color var(--theme-color-ease);
		}

		&__input-wrapper {
			position: relative;

			&--checkbox {
				display: flex;
				flex-wrap: wrap;
				align-items: center;
				gap: var(--space-md);
			}
		}

		&__input-icon {
			position: absolute;
			right: 15px;
			top: 50%;
			transform: translateY(-50%);
			width: 15px;
			height: auto;
			pointer-events: none;
			color: currentColor;
		}

		&__input {
			position: relative;
			width: 100%;
			min-height: 44px;
			padding: 1.15em 1em;
			font-family: var(--font-family-primary);
			line-height: 1.25;
			color: currentColor;
			text-align: inherit;
			background-color: transparent;
			border: 1px solid var(--form-input-border-color);
			border-radius: var(--form-input-radius);
			corner-shape: squircle;
			outline: none;
			transition:
				background-color var(--transition-fast-ease),
				color var(--theme-color-ease),
				border-color var(--theme-color-ease);
			font-size: 13px;

			@media (--screen-mobile) {
				font-size: 16px;
			}

			&::placeholder {
				color: rgba(var(--theme-ink-rgb), 0.35);
				transition:
					opacity var(--transition-fast-ease),
					color var(--theme-color-ease);
			}

			&:hover:not(:disabled):not(:focus) {
				background-color: var(--form-input-hover);
			}

			&:focus {
				border-color: var(--form-input-border-color-focus);
				background-color: var(--form-input-hover);

				&::placeholder {
					opacity: 0;
				}
			}

			&:disabled {
				opacity: 0.5;
				cursor: not-allowed;
			}
		}
	}
</style>
