/** The last page: a storm, Thor, and a way to get in touch. */
import type { Content } from "../content.ts";
import { h, whenNear } from "../dom.ts";
import type { Storm } from "../storm/storm.ts";
import { Thunder } from "../storm/thunder.ts";

export function contact({ email, last, name }: Content): HTMLElement {
  const stage = h("div", { class: "stage", role: "img", "aria-label": "Thor from the old Norse stories stands on a cliff in a storm with his hammer" });
  const call = h("button", { type: "button", class: "btn solid" }, "Call the lightning");
  const sound = h("button", { type: "button", class: "btn outline", "aria-pressed": "false" }, "Thunder sound: off");
  const copied = h("p", { class: "copied", role: "status" });
  const copy = h("button", { type: "button", class: "btn outline" }, "Copy email");
  const thunder = new Thunder();
  call.disabled = true;

  sound.addEventListener("click", () => {
    const on = thunder.toggle();
    sound.setAttribute("aria-pressed", String(on));
    sound.textContent = `Thunder sound: ${on ? "on" : "off"}`;
  });
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      copied.textContent = "Copied.";
    } catch {
      copied.textContent = "Couldn't copy. Press and hold the address instead.";
    }
  });

  let storm: Storm | undefined;
  call.addEventListener("click", () => storm?.strike());
  whenNear(stage, async () => {
    try {
      const { Storm: Scene } = await import("../storm/storm.ts");
      storm = new Scene(stage, (power) => thunder.play(power));
      call.disabled = false;
    } catch (error) {
      console.warn(error);
      stage.replaceChildren(h("img", { class: "still", src: "/storm.webp", alt: "" }));
      call.hidden = true;
      sound.hidden = true;
    }
  });

  return h(
    "section",
    { id: "contact", class: "storm" },
    stage,
    h(
      "div",
      { class: "wrap" },
      h(
        "div",
        { class: "storm-text" },
        h("h2", { class: "sec-title" }, last.title),
        h("p", {}, last.text),
        h("a", { class: "mail", href: `mailto:${email}` }, email),
        h("div", { class: "hero-actions" }, call, copy, sound),
        copied,
      ),
    ),
    h(
      "footer",
      { class: "wrap" },
      h("span", {}, `© ${new Date().getFullYear()} ${name}`),
      h("span", {}, "3D computer: ", h("a", { href: "https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66" }, "Gaming Desktop PC"), " by Yolala1232, ", h("a", { href: "https://creativecommons.org/licenses/by/4.0/" }, "CC BY 4.0"), ", made smaller"),
    ),
  );
}
