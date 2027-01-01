// Unlocks the page for developers in the browser. The password is never sent anywhere.
const form = document.querySelector("#gate"), said = document.querySelector("#said"), open = document.querySelector("#open");
const bytes = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));
form.addEventListener("submit", async event => {
  event.preventDefault();
  const button = form.querySelector("button"), { rounds, salt, iv, locked } = JSON.parse(form.dataset.locked);
  button.disabled = true;
  said.textContent = "Checking…";
  try {
    const from = await crypto.subtle.importKey("raw", new TextEncoder().encode(form.password.value.trim()), "PBKDF2", false, ["deriveKey"]);
    const lock = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: bytes(salt), iterations: rounds }, from, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const { address, key } = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(iv) }, lock, bytes(locked))));
    const [command, plain] = open.querySelectorAll("code");
    command.textContent = `apple source add '${address}'`;
    plain.textContent = address;
    open.querySelector("#key").textContent = key;
    form.reset();
    said.textContent = "";
    form.hidden = true;
    open.hidden = false;
    open.querySelector("h2").focus();
  } catch {
    said.textContent = "That password doesn’t fit. Check it and try again.";
    form.password.select();
  }
  button.disabled = false;
});
