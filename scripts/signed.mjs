// Makes a signed folder with stand-ins for all plugins, as `apple source build` would: `node scripts/signed.mjs FOLDER`.
// For looking at the site, and for its tests. What is in the packages is not a plugin.
import { createHash, generateKeyPairSync, randomBytes, sign } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { plugins } from "../src/plugins.mjs";

const does = { "free-books": ["catalog"], "free-audiobooks": ["catalog"], "free-comics": ["catalog"], "book-details": ["details"], dictionary: ["action"], "reading-year": ["page", "frame"], "paper-and-ink": ["theme"], "bring-your-shelves": ["import"], orchard: ["catalog", "details", "page", "frame", "action", "theme", "import", "convert", "schedule", "link"] };
export function signed(folder, { change = list => list, ids = plugins.map(({ id }) => id) } = {}) {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  const list = { format: 1, name: "Apothecary", description: "Stand-ins", key: publicKey.export({ format: "der", type: "spki" }).subarray(-32).toString("base64"), serial: 1, plugins: ids.map(id => {
    const data = randomBytes(60_000), file = `${id}/${id}-1.0.0-linux-x86_64.appleplugin`;
    mkdirSync(join(folder, id), { recursive: true });
    writeFileSync(join(folder, file), data);
    writeFileSync(join(folder, id, "icon.svg"), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"/>');
    return { id, name: id, description: "A stand-in.", maker: "Apothecary", icon: `${id}/icon.svg`, does: does[id] ?? ["page"], protocol: 1, versions: [{ version: "1.0.0", packages: { "linux-x86_64": { file, bytes: data.length, sha256: createHash("sha256").update(data).digest("hex") } } }] };
  }) };
  const bytes = Buffer.from(`${JSON.stringify(change(list), null, 2)}\n`);
  writeFileSync(join(folder, "apple-source.json"), bytes);
  writeFileSync(join(folder, "apple-source.json.sig"), `${sign(null, bytes, privateKey).toString("base64")}\n`);
  return list;
}
if (import.meta.main ?? process.argv[1] === import.meta.filename) { mkdirSync(process.argv[2], { recursive: true }); signed(process.argv[2]); }
