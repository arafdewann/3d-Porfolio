import type { Content } from "../content.ts";
import { h, outside, whenNear } from "../dom.ts";

export function home({ headline, intro, social, ticker }: Content): HTMLElement {
  const status = h("p", { class: "viewer-hint", role: "status" }, "Loading the 3D model");
  const frame = h("div", { class: "viewer-frame", role: "img", "aria-label": "3D model of a desk with a gaming computer" });
  whenNear(frame, async () => {
    try {
      const { showModel } = await import("../three/viewer.ts");
      await showModel(frame, "/pc.glb");
      status.textContent = "Drag to turn it";
    } catch (error) {
      console.warn(error);
      frame.replaceChildren(h("img", { class: "still", src: "/pc.webp", alt: "", style: "object-position:center" }));
      status.textContent = "This device shows a picture instead of the 3D model.";
    }
  });

  const words = () => h("span", {}, ...ticker.map((word) => h("span", {}, word)));
  return h(
    "section",
    { id: "home", class: "hero" },
    h(
      "div",
      { class: "wrap hero-grid" },
      h(
        "div",
        {},
        h("h1", {}, headline.first, h("em", {}, headline.second)),
        ...intro.map((text, i) => h("p", { class: i ? "whoami" : "short" }, text)),
        h(
          "div",
          { class: "hero-actions" },
          h("a", { class: "btn solid", href: "#projects" }, "See projects"),
          h("a", { class: "btn outline", href: "#contact" }, "Contact"),
        ),
        h("ul", { class: "socials" }, ...social.map(({ label, url }) => h("li", {}, outside(url, "", label)))),
      ),
      h("div", {}, frame, status),
    ),
    h("div", { class: "ticker", "aria-hidden": "true" }, h("div", { class: "ticker-track" }, words(), words(), words(), words())),
  );
}
