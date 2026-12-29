import { draw } from "../art.ts";
import type { Content, Project } from "../content.ts";
import { h, outside } from "../dom.ts";

function title(first: string, second: string): HTMLElement {
  return h("h2", { class: "sec-title" }, `${first} `, h("em", {}, second));
}

export function about({ about: { title: heading, text, roles } }: Content): HTMLElement {
  return h(
    "section",
    { id: "about" },
    h(
      "div",
      { class: "wrap about-grid" },
      h("div", {}, title("About", "me"), h("h3", { class: "big" }, heading), ...text.map((line) => h("p", {}, line))),
      h("ul", { class: "hats" }, ...roles.map((role) => h("li", {}, h("b", {}, role.name), role.text))),
    ),
  );
}

function card(project: Project, i: number): HTMLElement {
  const picture = project.image ? h("img", { src: project.image.src, alt: project.image.alt, loading: "lazy" }) : draw(project.art);
  return h(
    "article",
    { class: i ? "card" : "card wide" },
    h("div", { class: "thumb" }, picture),
    h(
      "div",
      { class: "card-body" },
      h("p", { class: "when" }, project.when),
      h("h3", {}, project.title),
      h("p", {}, project.text),
      project.numbers && h("p", { class: "numbers" }, ...project.numbers.map(({ value, label }) => h("span", {}, h("b", {}, value), ` ${label}`))),
      h("ul", { class: "stack" }, ...project.tools.map((tool) => h("li", {}, tool))),
      project.link && outside(project.link.url, "card-link", project.link.label),
    ),
  );
}

export function projects({ projects: list }: Content): HTMLElement {
  return h("section", { id: "projects", class: "alt" }, h("div", { class: "wrap" }, title("My", "projects"), h("div", { class: "cards" }, ...list.map(card))));
}

export function journey({ journey: steps }: Content): HTMLElement {
  return h(
    "section",
    { id: "journey" },
    h(
      "div",
      { class: "wrap" },
      title("My", "journey"),
      h("ol", { class: "steps" }, ...steps.map((step) => h("li", {}, h("p", { class: "when" }, step.when), h("h3", {}, step.title), h("p", { class: "where" }, step.place), h("p", {}, step.text)))),
    ),
  );
}

export function blog({ posts }: Content): HTMLElement {
  return h(
    "section",
    { id: "blog", class: "alt" },
    h(
      "div",
      { class: "wrap" },
      title("The", "blog"),
      h(
        "div",
        { class: "posts" },
        ...posts.map((post) =>
          h("article", { class: "post" }, h("p", { class: "when" }, post.topic), h("h3", {}, post.title), h("p", {}, post.intro), h("details", {}, h("summary", {}, "Read more", h("span", { class: "sr" }, ` of ${post.title}`)), h("p", {}, post.more))),
        ),
      ),
    ),
  );
}
