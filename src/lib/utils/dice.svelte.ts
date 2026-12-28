export function getDiceRolls(min: number, max: number, count: number): number[] {
	const rolls: number[] = [];
	for (let i = 0; i < count; i++) {
		rolls.push(Math.floor(Math.random() * (max - min + 1) + min));
	}
	return rolls;
}

export function getInitialDiceRolls(min: number, count: number): number[] {
	const rolls: number[] = [];
	for (let i = 0; i < count; i++) {
		rolls.push(min);
	}
	return rolls;
}

export function resizeDiceRolls(rolls: number[], min: number, count: number): number[] {
	if (count > rolls.length) return [...rolls, ...getInitialDiceRolls(min, count - rolls.length)];
	return rolls.slice(0, count);
}
