// Pauza v tréninku a návrat po ní. Hranice je heuristika (štítek praxe), délka návratu 2–4 týdny
// vychází ze Spiering 2023. Bez závislosti na Obsidianu.

import { addDays, daysBetween } from "../model/dates";

/** Jak dlouho po prvním tréninku po pauze se ještě připomíná postupný návrat. */
export const RETURN_WINDOW_DAYS = 14;

export type TrainingBreak =
	| { status: "away"; breakDays: number; lastDate: string }
	| { status: "returning"; breakDays: number; lastDate: string; returnedOn: string };

/** Probíhající pauza, nebo poslední návrat z pauzy za posledních 14 dní; jinak null. */
export function trainingBreak(dates: readonly string[], today: string, minDays: number): TrainingBreak | null {
	const past = [...new Set(dates.filter((d) => d <= today))].sort();
	const last = past[past.length - 1];
	if (last === undefined) return null;
	const sinceLast = daysBetween(last, today);
	if (sinceLast >= minDays) return { status: "away", breakDays: sinceLast, lastDate: last };
	const windowStart = addDays(today, -(RETURN_WINDOW_DAYS - 1));
	for (let i = past.length - 1; i > 0 && past[i]! >= windowStart; i--) {
		const breakDays = daysBetween(past[i - 1]!, past[i]!);
		if (breakDays >= minDays) return { status: "returning", breakDays, lastDate: past[i - 1]!, returnedOn: past[i]! };
	}
	return null;
}
