import { getDiceRolls, getInitialDiceRolls, resizeDiceRolls, toWholeInRange } from "#lib/utils/dice";

export type DicePreset = { label: string; count: number; min: number; max: number };

export const DICE_LIMITS = { minCount: 1, maxCount: 100, minValue: -99, maxValue: 999 };

export const PRESETS: DicePreset[] = [
	{ label: "Standard Dice", count: 2, min: 1, max: 6 },
	{ label: "Battle Dice", count: 2, min: 0, max: 3 },
	{ label: "Mob Die", count: 1, min: 1, max: 3 },
	{ label: "Hireling Die", count: 1, min: 1, max: 6 }
];

const DEFAULT_BATTLE_DICE_PRESET: DicePreset = PRESETS[1];
const ROLL_DURATION_MS = 250;

export class DiceState {
	#count = $state(DEFAULT_BATTLE_DICE_PRESET.count);
	#min = $state(DEFAULT_BATTLE_DICE_PRESET.min);
	#max = $state(DEFAULT_BATTLE_DICE_PRESET.max);
	rolls = $state<number[]>([]);
	rolling = $state(false);

	constructor() {
		this.rolls = getInitialDiceRolls(this.min, this.#count);
	}

	get count() {
		return this.#count;
	}
	set count(value: number) {
		this.#count = value;
		this.rolls = resizeDiceRolls(this.rolls, this.min, value);
	}

	get min() {
		return this.#min;
	}
	set min(value: number) {
		this.#min = toWholeInRange(value, DICE_LIMITS.minValue, this.#max, this.#min);
	}

	get max() {
		return this.#max;
	}
	set max(value: number) {
		this.#max = toWholeInRange(value, this.#min, DICE_LIMITS.maxValue, this.#max);
	}

	roll() {
		if (this.rolling) return;
		this.rolling = true;
		this.rolls = getDiceRolls(this.min, this.max, this.#count);
		setTimeout(() => {
			this.rolling = false;
		}, ROLL_DURATION_MS);
	}

	applyPreset(preset: DicePreset) {
		this.min = preset.min;
		this.max = preset.max;
		this.count = preset.count;
	}
}
