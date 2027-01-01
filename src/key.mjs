import { createHash } from "node:crypto";

/** What people compare: the first half of the SHA-256 of a source's public key, in groups of four, as Apple shows it. */
export const shown = key => {
  if (/^[0-9a-f]{4}( [0-9a-f]{4}){7}$/.test(key)) return key;
  const raw = Buffer.from(key, "base64");
  if (raw.length !== 32) throw new Error("The key has to be the one from apple-source.json, or the eight groups of four that Apple shows");
  return createHash("sha256").update(raw).digest("hex").slice(0, 32).match(/.{4}/g).join(" ");
};
