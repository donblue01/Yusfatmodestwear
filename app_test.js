import { doesNotMatch, match } from "node:assert";

Deno.test("app uses globalThis for browser APIs", async () => {
  const source = await Deno.readTextFile("app.js");

  match(source, /globalThis\.isSecureContext/);
  match(source, /globalThis\.open/);
  match(source, /globalThis\.location/);
  doesNotMatch(source, /\bwindow\.(?:open|location|isSecureContext)\b/);
});
