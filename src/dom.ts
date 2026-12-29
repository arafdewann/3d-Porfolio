/** Small helpers for making page elements. Text is always added as text, never as HTML. */

type Child = Node | string | false | null | undefined;
type Props = Record<string, string | boolean | number | ((event: Event) => void) | undefined>;

function fill(element: Element, props: Props, children: Child[]): void {
  for (const [name, value] of Object.entries(props)) {
    if (value === undefined || value === false) continue;
    if (typeof value === "function") element.addEventListener(name, value);
    else element.setAttribute(name, value === true ? "" : String(value));
  }
  element.append(...children.filter((child): child is Node | string => Boolean(child)));
}

export function h<Tag extends keyof HTMLElementTagNameMap>(tag: Tag, props: Props = {}, ...children: Child[]): HTMLElementTagNameMap[Tag] {
  const element = document.createElement(tag);
  fill(element, props, children);
  return element;
}

export function s<Tag extends keyof SVGElementTagNameMap>(tag: Tag, props: Props = {}, ...children: Child[]): SVGElementTagNameMap[Tag] {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
  fill(element, props, children);
  return element;
}

/** A link that opens another site in a new tab and says so to screen readers. */
export function outside(url: string, className: string, ...children: Child[]): HTMLAnchorElement {
  return h("a", { href: url, class: className, target: "_blank", rel: "noopener noreferrer" }, ...children, h("span", { class: "sr" }, " (new tab)"));
}

export const calm = matchMedia("(prefers-reduced-motion: reduce)");

/** Runs once, shortly before the element is on the screen. */
export function whenNear(element: Element, run: () => void, margin = "600px"): void {
  const watcher = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      watcher.disconnect();
      run();
    },
    { rootMargin: margin },
  );
  watcher.observe(element);
}
