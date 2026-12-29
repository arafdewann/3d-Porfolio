import "@fontsource-variable/lora";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "./style.css";
import { content } from "./content.ts";
import { h } from "./dom.ts";
import { contact } from "./sections/contact.ts";
import { followSections, header } from "./sections/header.ts";
import { home } from "./sections/home.ts";
import { about, blog, journey, projects } from "./sections/story.ts";

document.title = `${content.name} | Portfolio`;
document
  .getElementById("app")!
  .replaceWith(header(content), h("main", { id: "main", tabindex: "-1" }, home(content), about(content), projects(content), journey(content), blog(content), contact(content)));
followSections();
// The page is built by code, so a link like /#blog has to be followed after that.
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
