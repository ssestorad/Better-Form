// Vestavěné texty cviku pro zobrazení a doplnění poznámky. Bez Obsidianu.

import type { ExerciseNote } from "../model/types";
import { getLanguage, LANGUAGES } from "../i18n";
import { builtinExerciseIn } from "./exercises";
import { contentOf, exerciseId } from "./localize";

const TEXT_FIELDS = ["description", "technique", "mistakes"] as const;
export type ExerciseTextField = (typeof TEXT_FIELDS)[number];

/** Vestavěný cvik se stejným názvem nebo aliasem v kterémkoli jazyce; název a texty v jazyce rozhraní. */
export function builtinExercise(name: string): ExerciseNote | undefined {
	const id = exerciseId(name);
	return id === undefined ? undefined : builtinExerciseIn(id, getLanguage());
}

/** Texty, které v poznámce chybí a vestavěná knihovna je má. */
export function missingTexts(note: ExerciseNote): Partial<Record<ExerciseTextField, string>> {
	const builtin = builtinExercise(note.name);
	const missing: Partial<Record<ExerciseTextField, string>> = {};
	if (!builtin) return missing;
	for (const field of TEXT_FIELDS) {
		const value = builtin[field];
		if (note[field] === undefined && value !== undefined) missing[field] = value;
	}
	return missing;
}

/** Pro zobrazení lokalizuje standardní texty a zachová vlastní úpravy. */
export function withBuiltinTexts(note: ExerciseNote): ExerciseNote {
	const id = exerciseId(note.name);
	if (id === undefined) return note;
	const target = builtinExerciseIn(id, getLanguage());
	if (!target) return note;
	const versions = LANGUAGES.map((language) => builtinExerciseIn(id, language));
	const shown = { ...note };
	for (const field of TEXT_FIELDS) {
		const value = target[field];
		if (value !== undefined && (note[field] === undefined || versions.some((version) => version?.[field] === note[field]))) {
			shown[field] = value;
		}
	}
	if (!shown.equipment && target.equipment) shown.equipment = target.equipment;
	return shown;
}

/** Alternativní názvy pro detail. Vyhledávání dál používá všechny aliasy poznámky. */
export function visibleExerciseAliases(note: ExerciseNote): string[] {
	const id = exerciseId(note.name);
	if (id === undefined) return note.aliases;
	const language = getLanguage();
	const namesIn = (locale: typeof language) => {
		const builtin = builtinExerciseIn(id, locale);
		const local = contentOf(locale)?.exercises[id];
		return [builtin?.name, ...(local?.aliases ?? [])].filter((name): name is string => !!name);
	};
	const key = (name: string) => name.trim().toLowerCase();
	const spelling = (name: string) => key(name).replace(/[\s-]+/g, "");
	const known = new Set(LANGUAGES.flatMap(namesIn).map(key));
	const spellings = new Set(LANGUAGES.flatMap((locale) => namesIn(locale).slice(0, 1)).map(spelling));
	const candidates = [...namesIn(language), ...note.aliases.filter((alias) =>
		!known.has(key(alias)) || (spellings.has(spelling(alias)) &&
			namesIn(language).slice(0, 1).some((name) => spelling(name) === spelling(alias))),
	)];
	const seen = new Set([key(note.name)]);
	return candidates.filter((name) => {
		const lowered = key(name);
		if (seen.has(lowered)) return false;
		seen.add(lowered);
		return true;
	});
}

/** Odrážkový text („- a\n- b“) → řádky. */
export function bulletLines(text: string | undefined): string[] {
	if (!text) return [];
	return text
		.split("\n")
		.map((line) => line.replace(/^\s*[-*]\s+/, "").trim())
		.filter((line) => line !== "");
}
