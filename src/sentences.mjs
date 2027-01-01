// What a plugin may do, in the sentences that Apple shows before it is installed.
const does = {
  catalog: "Brings books into Discover and the search.",
  details: "Describes books that are here, and sees their titles, authors and ISBN.",
  page: "Adds pages to Apple.",
  frame: "Has pages with code of its own, sealed off from the rest of Apple.",
  theme: "Adds themes.",
  import: "Brings shelves and lists from elsewhere.",
  convert: "Opens formats that Apple can’t, and reads those files.",
  schedule: "Does work at set times.",
};
const on = { book: "a book", selection: "selected text, and then sees that text", author: "an author", series: "a series" };
const knows = { names: "Sees your name.", library: "Sees the details of your books.", places: "Sees where you are in your books.", marks: "Sees your highlights and notes." };
const may = { files: "Reads the file of a book when you use one of its entries there.", collections: "Changes your collections.", places: "Changes where you are in your books.", notices: "Sends you notices." };
const list = words => words.length < 2 ? words.join("") : `${words.slice(0, -1).join(", ")} and ${words.at(-1)}`;

/** `plugin` is its entry in the signed list. A maker's own sentences there win; anything unknown stops the build,
    because a permission must never go unsaid. */
export function sentences(plugin) {
  const said = plugin.versions?.[0]?.says ?? plugin.says;
  if (Array.isArray(said)) return said;
  const known = (table, words = []) => words.map(word => { if (!table[word]) throw new Error(`src/sentences.mjs has no sentence for "${word}" of ${plugin.id}`); return table[word]; });
  const places = [...new Set((plugin.actions ?? []).flatMap(action => action.on))];
  return [
    ...known(does, plugin.does.filter(word => !["action", "link"].includes(word))),
    ...(plugin.does.includes("action") ? (places.length ? known(on, places) : ["books, or of selected text"]).map(place => `Adds entries to the menu of ${place}.`) : []),
    ...known(knows, plugin.knows), ...known(may, plugin.may),
    ...(plugin.link?.hears?.length ? [`Hears what happens in Apple: ${list(plugin.link.hears)}.`] : []),
    ...(plugin.link?.acts?.length ? [`Does things in Apple: ${list(plugin.link.acts)}.`] : []),
    // A list that names no hosts says nothing about them, and so does this.
    ...(plugin.hosts ? [plugin.hosts.length ? `Connects to ${list(plugin.hosts)}.` : "Connects to nothing on the internet."] : []),
  ];
}
