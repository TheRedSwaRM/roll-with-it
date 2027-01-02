/**
 * Generate a set of random dice rolls within an inclusive range.
 *
 * @param min - The minimum possible roll.
 * @param max - The maximum possible roll.
 * @param count - The number of rolls to generate.
 * @returns An array containing the random rolls. Returns an empty array when `count` is zero or negative.
 */
export function getDiceRolls(min: number, max: number, count: number): number[] {
	if (count <= 0) return [];
	return Array(count)
		.fill(0)
		.map(() => Math.floor(Math.random() * (max - min + 1) + min));
}

/**
 * Set the initial dice rolls at the minimum value.
 *
 * @param min - The value assigned to each initial roll.
 * @param count - The number of initial rolls to create.
 * @returns An array containing `count` copies of `min`. Returns an empty array when `count` is zero or negative.
 */
export function getInitialDiceRolls(min: number, count: number): number[] {
	if (count <= 0) return [];
	return Array(count).fill(min);
}

/**
 * Adjust the size of an existing array of dice rolls to match a new count.
 * When new dice are added (i.e., the new count is greater than the current
 * roll count), existing rolls are preserved and additional
 * rolls are initialized to `min` value.
 *
 * When the new count is smaller, the array is truncated.
 *
 * @param rolls - The existing dice rolls.
 * @param min - The value used for any newly added rolls.
 * @param count - The desired number of rolls.
 * @returns The resized array of rolls. Returns an empty array when `count` is zero or negative.
 */
export function resizeDiceRolls(rolls: number[], min: number, count: number): number[] {
	if (count <= 0) return [];
	if (count > rolls.length) return [...rolls, ...getInitialDiceRolls(min, count - rolls.length)];
	return rolls.slice(0, count);
}

export function toWholeInRange(value: number, min: number, max: number, fallback: number): number {
	if (!Number.isFinite(value)) return fallback;
	return Math.min(max, Math.max(min, Math.round(value)));
}
