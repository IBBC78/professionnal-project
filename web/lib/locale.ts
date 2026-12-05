import { z } from "zod";
export type Locale = "fr" | "en";
export function isLocale(value: string): value is Locale {
  return value === "fr" || value === "en";
}
export const zLocale = z.enum(["fr", "en"]);
