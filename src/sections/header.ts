import type { Content } from "../content.ts";
import { h } from "../dom.ts";

const PAGES = [["home", "Home"], ["about", "About"], ["projects", "Projects"], ["journey", "Journey"], ["blog", "Blog"], ["contact", "Contact"]] as const;

export function header({ name, initials }: Content): HTMLElement {
  const links = PAGES.map(([id, label]) => h("a", { href: `#${id}` }, label));
  const nav = h("nav", { id: "nav", class: "nav", "aria-label": "Main" }, ...links);
  const burger = h("button", { type: "button", class: "burger", "aria-expanded": "false", "aria-controls": "nav", "aria-label": "Menu" }, h("span"), h("span"), h("span"));
  const set = (open: boolean) => {
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  };
  const isOpen = () => burger.getAttribute("aria-expanded") === "true";
  burger.addEventListener("click", () => set(!isOpen()));
  nav.addEventListener("click", () => set(false));
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;
    set(false);
    burger.focus();
  });
  return h("header", { class: "site-header" }, h("div", { class: "wrap" }, h("a", { class: "badge", href: "#home", "aria-label": `${name}, back to top` }, initials), nav, burger));
}

/** Marks the menu link of the section you are looking at. */
export function followSections(): void {
  const links = new Map(PAGES.map(([id]) => [id as string, document.querySelector(`.nav a[href="#${id}"]`)]));
  const watcher = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        for (const [id, link] of links) {
          if (id === target.id) link?.setAttribute("aria-current", "true");
          else link?.removeAttribute("aria-current");
        }
      }
    },
    { rootMargin: "-45% 0px -50%" },
  );
  for (const id of links.keys()) {
    const section = document.getElementById(id);
    if (section) watcher.observe(section);
  }
}
