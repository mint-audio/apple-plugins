// Locks what developers get to see: `node gate.mjs developers.json`, with {"password","address","key"} as JSON on standard input.
// Only the locked text is ever on the site. Its strength is the password's, so use a long random one.
import { readFileSync, writeFileSync } from "node:fs";
import { shown } from "./src/key.mjs";

const ask = JSON.parse(readFileSync(0, "utf8")), file = process.argv[2];
if (!file) throw new Error("Say where to write it: node gate.mjs developers.json");
if (!(ask.password?.length >= 20) || !ask.address?.startsWith("https://") || !ask.key) throw new Error("It needs a password of 20 characters or more, an address that begins with https:// and a key");
const rounds = 600_000, salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
const from = await crypto.subtle.importKey("raw", new TextEncoder().encode(ask.password), "PBKDF2", false, ["deriveKey"]);
const lock = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations: rounds }, from, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
const locked = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, lock, new TextEncoder().encode(JSON.stringify({ address: ask.address, key: shown(ask.key) })));
const text = bytes => Buffer.from(bytes).toString("base64");
writeFileSync(file, `${JSON.stringify({ rounds, salt: text(salt), iv: text(iv), locked: text(locked) })}\n`);
