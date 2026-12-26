/**
 * The curator's settings schema (settings finish, Task 12): a SYSTEM
 * schema — every key is server-wide, marked `x-sigrun-overridable` so
 * core derives the per-user override form (the user wins where an
 * override is set and valid; the system value stands otherwise).
 * Existing per-user files keep working as overrides: same file, same
 * keys, and the declared handle's `effective(user)` resolves them.
 */
import { type Static } from "@earendil-works/pi-schema";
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
export declare const CURATOR_SCHEMA: import("@earendil-works/pi-schema").Schema<{
    enabled: boolean;
    paused: boolean;
    idleModel?: string | undefined;
    threshold: number;
    dailyRuns: number;
}>;
export type CuratorUserSettings = Static<typeof CURATOR_SCHEMA>;
