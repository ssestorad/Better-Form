import { quickLinksPage } from "../../src/settings/modulesSettings";
import type { SettingsHost } from "../../src/settings/settingsUi";
import { describe, expect, it } from "vitest";
import { parseQuickAction } from "../../src/data/quickAction";

describe("rychlé akce z odkazu obsidian://better-form", () => {
	it("uses cmd when Obsidian supplies its protocol action", () => {
		expect(parseQuickAction({ action: "better-form", cmd: "checkin" })).toEqual({ kind: "checkin" });
	});
	it("check-in, zápis tréninku ze šablony, karta a synchronizace", () => {
		expect(parseQuickAction({ action: "checkin" })).toEqual({ kind: "checkin" });
		expect(parseQuickAction({ action: "check-in", date: "2026-11-19" })).toEqual({ kind: "checkin", date: "2026-11-19" });
		expect(parseQuickAction({ action: "log", template: " Push – gym ", sport: "strength" })).toEqual({ kind: "log", template: "Push – gym", sport: "strength" });
		expect(parseQuickAction({ action: "tab", tab: "plan" })).toEqual({ kind: "tab", tab: "plan" });
		expect(parseQuickAction({ action: "sync", service: "garmin" })).toEqual({ kind: "sync", service: "garmin" });
	});

	it("počítadlo programu jen s rozumným počtem opakování", () => {
		expect(parseQuickAction({ action: "counter", program: "100 kliků denně", reps: "20" })).toEqual({ kind: "counter", program: "100 kliků denně", reps: 20 });
		expect(parseQuickAction({ action: "counter", program: "X", reps: "0" })).toBeNull();
		expect(parseQuickAction({ action: "counter", program: "X", reps: "2.5" })).toBeNull();
		expect(parseQuickAction({ action: "counter", reps: "10" })).toBeNull();
	});

	it("neplatné hodnoty se zahodí, neznámá akce nic nedělá", () => {
		expect(parseQuickAction({ action: "log", date: "zítra", sport: "golf" })).toEqual({ kind: "log" });
		expect(parseQuickAction({ action: "sync", service: "fitbit" })).toBeNull();
		expect(parseQuickAction({ action: "tab" })).toBeNull();
		expect(parseQuickAction({ action: "smazat" })).toBeNull();
		expect(parseQuickAction({})).toBeNull();
	});
});

it("generates six links that survive Obsidian URI dispatch", () => {
	const host = {
		app: { vault: { getName: () => "My vault & friends" } },
		plugin: {
			index: {
				all: (type: string) => type === "template"
					? [{ note: { name: "Push / forza & mobilità" } }]
					: [{ note: { name: "20 trazioni #1", items: [{ target: { kind: "daily_total" } }] } }],
			},
		},
	} as unknown as SettingsHost;
	const page = quickLinksPage(host);
	const group = "type" in page && page.type === "page" ? page.items?.[0] : undefined;
	if (!group || !("type" in group) || group.type !== "group") throw new Error("Missing quick links settings group");
	const links = (group.items ?? []).map((item) =>
		new URL(String("desc" in item ? item.desc : "").match(/obsidian:\/\/\S+$/)![0]),
	);
	expect(links).toHaveLength(6);
	const actions = links.map((url) => {
		expect(url.hostname).toBe("better-form");
		expect(url.searchParams.get("vault")).toBe("My vault & friends");
		expect(url.searchParams.has("action")).toBe(false);
		expect(url.searchParams.has("cmd")).toBe(true);
		return parseQuickAction({ ...Object.fromEntries(url.searchParams), action: url.hostname });
	});
	expect(actions).toEqual([
		{ kind: "checkin" },
		{ kind: "log" },
		{ kind: "log", template: "Push / forza & mobilità" },
		{ kind: "tab", tab: "plan" },
		{ kind: "counter", program: "20 trazioni #1", reps: 20 },
		{ kind: "sync", service: "garmin" },
	]);
	for (const service of ["strava", "runna"]) {
		expect(parseQuickAction({ action: "better-form", cmd: "sync", service })).toEqual({ kind: "sync", service });
	}
	expect(parseQuickAction({ action: "log", cmd: "check-in" })).toEqual({ kind: "checkin" });
	for (const cmd of ["", "unknown", "counter"]) {
		expect(parseQuickAction({ action: "checkin", cmd })).toBeNull();
	}
});
