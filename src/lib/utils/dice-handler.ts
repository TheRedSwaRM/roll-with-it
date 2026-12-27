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