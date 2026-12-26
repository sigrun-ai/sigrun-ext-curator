/**
 * The curator's settings schema (settings finish, Task 12): a SYSTEM
 * schema — every key is server-wide, marked `x-sigrun-overridable` so
 * core derives the per-user override form (the user wins where an
 * override is set and valid; the system value stands otherwise).
 * Existing per-user files keep working as overrides: same file, same
 * keys, and the declared handle's `effective(user)` resolves them.
 */

import { bool, int, obj, opt, str, type Static } from "@earendil-works/pi-schema";

const positiveInteger = (
	defaultValue: number,
	title: string,
	description: string,
	overridable: boolean,
) =>
	int({
		minimum: 1,
		default: defaultValue,
		title,
		description,
		"x-sigrun-apply": "live",
		...(overridable ? { "x-sigrun-overridable": true } : {}),
	});

/**
 * Widen a TypeBox schema to the host's structural JSON-Schema contract
 * (`SettingsJsonSchema = Readonly<Record<string, unknown>>`): TypeBox's
 * TObject carries no string index signature, but every schema it builds
 * IS a plain JSON object. The `Static` types stay on the original.
 */
/**
 * Widen a pi-schema schema to the host's structural JSON-Schema contract
 * (`SettingsJsonSchema = Readonly<Record<string, unknown>>`).
 *
 * The annotation is load-bearing for DECLARATION EMIT as well as for the host
 * contract: pi-schema brands its schemas with a private `STATIC` symbol, which
 * `tsc --declaration` cannot name in an exported const (TS4023). Naming the
 * type here gives the emitted .d.ts something it can write.
 */
function asJsonSchema<T extends object>(schema: T): T & Readonly<Record<string, unknown>> {
	return schema as T & Readonly<Record<string, unknown>>;
}

/**
 * The host contract for an exported schema.
 *
 * `tsc --declaration` cannot name pi-schema's private `STATIC` brand on an
 * exported const (TS4023), and annotating the const itself would erase the
 * schema's `Static` type at every use. So the const keeps its inferred type and
 * the emitted .d.ts names THIS alias instead.
 */
export type SettingsJsonSchema = Readonly<Record<string, unknown>>;

/**
 * The `x-sigrun-*` keywords are sigrun's own settings contract: the settings
 * form reads them, and pi-schema's `Annotations` type names none of them.
 * Merging them into that interface widens what every builder accepts, so the
 * schema below reads exactly as its JSON does — no cast, and `Static<...>`
 * keeps describing the settings object.
 */
declare module "@earendil-works/pi-schema" {
	interface Annotations<T = unknown> {
		"x-sigrun-apply"?: "live" | "restart";
		"x-sigrun-summary"?: readonly string[];
		"x-sigrun-key"?: string;
		"x-sigrun-env"?: string;
		"x-sigrun-overridable"?: boolean;
		"x-sigrun-model"?: string;
		"x-sigrun-inherit"?: boolean;
	}
}

export const CURATOR_SCHEMA = (obj({
	enabled: bool({
		default: true,
		title: "Enabled",
		"x-sigrun-apply": "live",
		"x-sigrun-overridable": true,
		description: "Whether the curator runs for you at all.",
	}),
	paused: bool({
		default: false,
		title: "Paused",
		"x-sigrun-apply": "live",
		"x-sigrun-overridable": true,
		description: "Pause the loops without disabling the view or /learn (a vacation switch).",
	}),
	idleModel: opt(
		str({
			minLength: 1,
			title: "Idle model",
			"x-sigrun-apply": "live",
			"x-sigrun-model": "chat",
			"x-sigrun-overridable": true,
			description: "The model idle-pass digest runs use (absent: the server default).",
		}),
	),
	threshold: positiveInteger(10, "Review every N model calls", "Model calls between reviews.", true),
	dailyRuns: positiveInteger(12, "Digest runs per day", "Idle-pass digest runs per day.", true),
}, { open: true }));

export type CuratorUserSettings = Static<typeof CURATOR_SCHEMA>;
