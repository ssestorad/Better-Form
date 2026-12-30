import { describe, expect, it } from "vitest";
import { trainingBreak } from "../../src/calc/trainingBreak";
import { returnAfterBreakRule } from "../../src/rules/rules";
import type { RuleContext } from "../../src/rules/types";

describe("návrat po pauze", () => {
	it("bez tréninků není pauza", () => {
		expect(trainingBreak([], "2026-11-15", 14)).toBeNull();
	});

	it("1. 11. → 15. 11. je 14 dní, 14. 11. ještě ne", () => {
		expect(trainingBreak(["2026-11-01"], "2026-11-15", 14)).toEqual({ status: "away", breakDays: 14, lastDate: "2026-11-01" });
		expect(trainingBreak(["2026-11-01"], "2026-11-14", 14)).toBeNull();
	});

	it("první trénink po pauze: 1. 10. → 20. 10. je 19 dní, návrat platí dalších 14 dní", () => {
		const dates = ["2026-10-01", "2026-10-20"];
		expect(trainingBreak(dates, "2026-10-20", 14)).toEqual({ status: "returning", breakDays: 19, lastDate: "2026-10-01", returnedOn: "2026-10-20" });
		expect(trainingBreak([...dates, "2026-10-22"], "2026-11-02", 14)?.status).toBe("returning");
		expect(trainingBreak([...dates, "2026-10-22", "2026-11-01"], "2026-11-03", 14)).toBeNull();
	});

	it("bere poslední pauzu, nezáleží na pořadí a opakovaných dnech", () => {
		const dates = ["2026-10-20", "2026-08-01", "2026-10-01", "2026-10-01", "2026-09-01"];
		expect(trainingBreak(dates, "2026-10-21", 14)).toEqual({ status: "returning", breakDays: 19, lastDate: "2026-10-01", returnedOn: "2026-10-20" });
	});

	it("budoucí tréninky se nepočítají", () => {
		expect(trainingBreak(["2026-11-01", "2026-11-20"], "2026-11-15", 14)).toEqual({ status: "away", breakDays: 14, lastDate: "2026-11-01" });
	});

	it("hranice jde změnit v nastavení", () => {
		expect(trainingBreak(["2026-11-01"], "2026-11-08", 7)?.status).toBe("away");
	});
});

describe("pravidlo návratu po pauze", () => {
	const ctx = (trainingBreakValue: RuleContext["trainingBreak"]) => ({ trainingBreak: trainingBreakValue }) as RuleContext;

	it("bez pauzy mlčí", () => {
		expect(returnAfterBreakRule.evaluate(ctx(null))).toBeNull();
	});

	it("radí postupný návrat, odkazuje na odborníka a je označené jako praxe", () => {
		const rec = returnAfterBreakRule.evaluate(ctx({ status: "away", breakDays: 14, lastDate: "2026-11-01" }))!;
		expect(rec.level).toBe("suggest");
		expect(rec.text).toContain("2–4 týdnů");
		expect(rec.text).toContain("lékaře");
		expect(rec.reasons).toHaveLength(1);
		expect(returnAfterBreakRule.evidence).toBe("practice");
		expect(returnAfterBreakRule.sources).toContain("spiering2023");
	});

	it("po návratu má vlastní nadpis", () => {
		const away = returnAfterBreakRule.evaluate(ctx({ status: "away", breakDays: 19, lastDate: "2026-10-01" }))!;
		const back = returnAfterBreakRule.evaluate(ctx({ status: "returning", breakDays: 19, lastDate: "2026-10-01", returnedOn: "2026-10-20" }))!;
		expect(back.title).not.toBe(away.title);
	});
});
